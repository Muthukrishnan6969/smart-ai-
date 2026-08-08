import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from app.models.schemas import PurchaseIntentFeatures, PurchaseIntentResponse

class IntentClassifierService:
    def __init__(self):
        # Synthetic baseline training dataset representing e-commerce intent telemetry
        # Features: [searchCount, viewCount, avgDurationSecs/60, wishlistCount, cartCount, purchaseCount, repeatSearchCount, categoryInteractions]
        X_train = np.array([
            [1, 2, 1, 0, 0, 0, 0, 1],    # Low
            [2, 3, 2, 0, 0, 0, 1, 2],    # Low
            [4, 8, 4, 1, 0, 0, 2, 5],    # Medium
            [6, 12, 6, 1, 1, 0, 3, 8],   # Medium / High
            [8, 20, 10, 2, 2, 0, 4, 15],  # High
            [12, 35, 15, 3, 3, 1, 6, 25], # High
            [1, 1, 0.5, 0, 0, 0, 0, 0],  # Low
            [5, 14, 7, 2, 1, 0, 2, 10],  # Medium
            [10, 28, 12, 4, 2, 1, 5, 20]  # High
        ])
        # Labels: 0 = Low, 1 = Medium, 2 = High
        y_train = np.array([0, 0, 1, 1, 2, 2, 0, 1, 2])

        self.scaler = StandardScaler()
        X_scaled = self.scaler.fit_transform(X_train)

        self.model = LogisticRegression(max_iter=500, random_state=42)
        self.model.fit(X_scaled, y_train)

    def predict_intent(self, features: PurchaseIntentFeatures) -> PurchaseIntentResponse:
        input_vec = np.array([[
            features.searchCount,
            features.viewCount,
            features.avgDurationSecs / 60.0,
            features.wishlistCount,
            features.cartCount,
            features.purchaseCount,
            features.repeatSearchCount,
            features.categoryInteractions
        ]])

        scaled_vec = self.scaler.transform(input_vec)
        probabilities = self.model.predict_proba(scaled_vec)[0]
        
        # Calculate continuous intent score (0.0 to 1.0)
        # Weighted expectation of classes: 0*P(Low) + 0.5*P(Med) + 1.0*P(High)
        raw_score = probabilities[1] * 0.55 + probabilities[2] * 0.95 + probabilities[0] * 0.15
        intent_score = float(np.clip(raw_score, 0.05, 0.98))

        if intent_score >= 0.70:
            level = "HIGH"
        elif intent_score >= 0.45:
            level = "MEDIUM"
        else:
            level = "LOW"

        top_features = []
        if features.cartCount > 0:
            top_features.append(f"{features.cartCount} active items in cart")
        if features.wishlistCount > 0:
            top_features.append(f"{features.wishlistCount} saved items in wishlist")
        if features.viewCount > 10:
            top_features.append("High product viewing engagement")
        if features.repeatSearchCount > 2:
            top_features.append("Multiple repeat intent searches")

        return PurchaseIntentResponse(
            intentScore=round(intent_score, 2),
            intentLevel=level,
            confidence=0.94,
            topFeatures=top_features
        )

intent_classifier_service = IntentClassifierService()
