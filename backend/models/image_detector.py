import os
import torch
import torch.nn as nn
import timm


class ImageDeepfakeDetector(nn.Module):
    def __init__(
        self,
        model_name: str = "convnext_small.fb_in22k",
        pretrained: bool = True,
        weights_path: str | None = None,
    ):
        super().__init__()
        self.backbone = timm.create_model(
            model_name, pretrained=pretrained, num_classes=0
        )
        in_features = self.backbone.num_features

        self.head = nn.Sequential(
            nn.LayerNorm(in_features),
            nn.Dropout(0.3),
            nn.Linear(in_features, 256),
            nn.GELU(),
            nn.Linear(256, 1),
        )

        if weights_path and os.path.exists(weights_path):
            state_dict = torch.load(weights_path, map_location="cpu", weights_only=True)
            self.load_state_dict(state_dict)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        features = self.backbone(x)
        return self.head(features)