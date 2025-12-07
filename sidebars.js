// sidebars.js

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Preface',
      items: ['preface/intro'],
      link: {
        type: 'doc',
        id: 'preface/intro',
      },
    },
    {
      type: 'category',
      label: 'Module 1: Robotic Nervous System (ROS 2)',
      items: [
        'module-1/introduction',
        'module-1/ros2-concepts',
        'module-1/ros2-architecture',
        'module-1/nodes-topics-services',
        {
          type: 'category',
          label: 'Exercises',
          items: ['module-1/exercises/ros2-basics'],
        },
        {
          type: 'category',
          label: 'Assessments',
          items: ['module-1/assessments/ros2-quiz'],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 2: Digital Twin & Simulation (Gazebo & Unity)',
      items: [
        'module-2/introduction',
        'module-2/gazebo-basics',
        'module-2/unity-basics',
        'module-2/nvidia-isaac-sim',
        {
          type: 'category',
          label: 'Exercises',
          items: [
            'module-2/exercises/gazebo-simulation',
            'module-2/exercises/unity-simulation'
          ],
        },
        {
          type: 'category',
          label: 'Projects',
          items: ['module-2/projects/isaac-mini-project'],
        },
        {
          type: 'category',
          label: 'Assessments',
          items: ['module-2/assessments/simulation-quiz'],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 3: AI-Robot Brain (Isaac Sim)',
      items: [
        'module-3/introduction',
        'module-3/isaac-architecture',
        'module-3/robot-control',
        {
          type: 'category',
          label: 'Exercises',
          items: ['module-3/exercises/robot-control-exercise'],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action (VLA)',
      items: [
        'module-4/introduction',
        'module-4/vla-concepts',
        'module-4/vla-implementation',
        {
          type: 'category',
          label: 'Projects',
          items: ['module-4/projects/vla-integration'],
        },
      ],
    },
    {
      type: 'category',
      label: 'Capstone Project: Autonomous Humanoid',
      items: [
        'capstone-project/introduction',
        'capstone-project/project-outline',
        'capstone-project/evaluation-rubric',
      ],
    },
    {
      type: 'category',
      label: 'Appendices',
      items: [
        'appendices/hardware-setup',
        'appendices/code-references',
        'appendices/glossary',
        'appendices/educator-guide',
      ],
    },
  ],
};

export default sidebars;