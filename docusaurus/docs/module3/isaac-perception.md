---
id: isaac-perception
title: Isaac Perception & Navigation
---

## Perception Pipeline

- Use camera & depth sensors for environment understanding
- Implement simple object detection

### Example: Capture Camera Data

```python
# Isaac ROS Python snippet
import numpy as np
from isaac_ros import Camera

camera = Camera()
image = camera.capture()
print("Image shape:", np.array(image).shape)
