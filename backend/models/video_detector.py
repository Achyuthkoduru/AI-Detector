import os
import torch
import torch.nn as nn
import timm


class VideoDeepfakeDetector(nn.Module):
    def __init__(
        self,
        backbone_name: str = "tf_efficientnet_b0.ns_jft_in1k",
        hidden_dim: int = 256,
        pretrained: bool = True,
        weights_path: str | None = None,
    ):
        super().__init__()
        self.encoder = timm.create_model(
            backbone_name, pretrained=pretrained, num_classes=0
        )
        feat_dim = self.encoder.num_features

        self.lstm = nn.LSTM(
            input_size=feat_dim,
            hidden_size=hidden_dim,
            num_layers=2,
            batch_first=True,
            bidirectional=True,
            dropout=0.2,
        )

        self.classifier = nn.Sequential(
            nn.Linear(hidden_dim * 2, 128),
            nn.ReLU(),
            nn.Dropout(0.2),
            nn.Linear(128, 1),
        )

        if weights_path and os.path.exists(weights_path):
            state_dict = torch.load(weights_path, map_location="cpu", weights_only=True)
            self.load_state_dict(state_dict)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # x shape: (Batch, Frames, Channels, Height, Width)
        b, f, c, h, w = x.shape
        x = x.view(b * f, c, h, w)

        frame_features = self.encoder(x)
        frame_features = frame_features.view(b, f, -1)

        lstm_out, _ = self.lstm(frame_features)
        pooled = torch.mean(lstm_out, dim=1)
        return self.classifier(pooled)