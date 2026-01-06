# Physical AI & Humanoid Robotics — Book Specification

## Purpose
This specification defines an AI-native textbook for teaching
Physical AI & Humanoid Robotics as a university-level course.

The book bridges digital intelligence (LLMs, agents)
with physical embodiment (robots, sensors, actuators).

## Target Audience
- AI / Software Engineering students
- Python programmers with basic ML knowledge
- No prior robotics experience required

## Teaching Philosophy
- Concept → Physical intuition → Implementation
- Simulation first, then real hardware
- Language → Action pipelines using AI agents

## Learning Outcomes
By the end of this course, students will be able to:
1. Explain principles of Physical AI and embodied intelligence
2. Build ROS 2-based robotic control systems
3. Simulate robots using Gazebo and NVIDIA Isaac Sim
4. Integrate perception, planning, and action
5. Use LLMs for cognitive robotic planning
6. Deploy AI to edge devices (Jetson)

## Book Structure

### Module 0: Foundations of Physical AI
- Introduction to Physical AI
- Embodied Intelligence
- Why Humanoid Robots Matter

### Module 1: The Robotic Nervous System (ROS 2)
- ROS 2 architecture
- Nodes, Topics, Services, Actions
- Python agents with rclpy
- URDF for humanoid robots

### Module 2: The Digital Twin
- Gazebo physics simulation
- Sensor simulation (LiDAR, Camera, IMU)
- Unity-based visualization

### Module 3: The AI Robot Brain (NVIDIA Isaac)
- Isaac Sim overview
- Synthetic data generation
- Isaac ROS and VSLAM
- Navigation with Nav2

### Module 4: Vision-Language-Action (VLA)
- Voice-to-action pipelines
- LLM-based task planning
- Language → ROS execution

### Capstone Project
- Autonomous humanoid robot
- Sim-to-real transfer
- Conversational AI integration

## AI-Native Features
- Embedded RAG chatbot inside each chapter
- Chapter-aware question answering
- Selected-text question answering
- Personalized content based on learner background
- Urdu translation support

## Tooling Constraints
- Frontend: Docusaurus
- Backend: FastAPI
- Vector DB: Qdrant
- SQL DB: Neon Serverless Postgres
- LLM: OpenAI Agents / ChatKit
