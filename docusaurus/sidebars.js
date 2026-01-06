module.exports = {
  tutorialSidebar: [
    'intro',
    'course-overview',
    'lab-architecture',
    {
      type: 'category',
      label: 'Module 1: ROS 2 – Robotic Nervous System',
      items: [
        'module1/ros2-intro',
        'module1/ros2-python-rclpy',
      ],
    },
    {
      type: 'category',
      label: 'Module 2: Digital Twin (Gazebo & Unity)',
      items: [
        'module2/gazebo-setup',
      ],
    },
    {
      type: 'category',
      label: 'Module 3: AI Robot Brain (NVIDIA Isaac)',
      items: [
        'module3/isaac-intro',
        'module3/isaac-perception',
      ],
    },
    {
      type: 'category',
      label: 'Module 4: Vision–Language–Action',
      items: [
        'module4/llm-planning-ros2',
        'module4/voice-to-action',
      ],
    },
  ],
};
