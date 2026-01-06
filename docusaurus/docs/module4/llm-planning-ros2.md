---
id: llm-planning-ros2
title: LLM Planning
---

# Vision-Language-Action (VLA)

The final layer is giving the robot a "reasoning" brain. We use Large Language Models to translate human intent into ROS commands.

### The Pipeline
1. **Input:** "Find the blue cup and bring it to me."
2. **LLM:** Decomposes command into sub-tasks (Find -> Pick -> Move).
3. **ROS 2:** Executes joint trajectories.

```python
# Pseudo-code for LLM Planner
response = llm.generate("User wants to move forward 2 meters. Output ROS command.")
# Response: "ros2 topic pub /cmd_vel geometry_msgs/msg/Twist '{linear: {x: 2.0}}'"