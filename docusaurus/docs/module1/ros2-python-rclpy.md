
---

### **4. docs/module1/ros2-python-rclpy.md**
```markdown
---
id: ros2-python-rclpy
title: Python & rclpy
---

## Using Python with ROS 2

ROS 2 provides `rclpy` for Python bindings.

### Example: Publisher Node

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class Talker(Node):
    def __init__(self):
        super().__init__('talker')
        self.publisher_ = self.create_publisher(String, 'chatter', 10)
        self.timer = self.create_timer(1.0, self.timer_callback)

    def timer_callback(self):
        msg = String()
        msg.data = "Hello ROS 2"
        self.publisher_.publish(msg)
        self.get_logger().info(f"Published: {msg.data}")

def main():
    rclpy.init()
    node = Talker()
    rclpy.spin(node)
    rclpy.shutdown()

if __name__ == "__main__":
    main()
