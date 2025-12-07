# Module 2: Digital Twin & Simulation (Gazebo & Unity)

## Introduction to Robot Simulation with Gazebo & Unity

Module 2 builds on the ROS 2 foundations established in Module 1 and introduces you to robot simulation environments. Simulation is a crucial aspect of embodied intelligence development, allowing for safe, cost-effective, and rapid testing of robot behaviors before deployment on physical hardware.

## Learning Objectives

By the end of this module, you will be able to:
- Understand the role of simulation in robotics development
- Set up and operate Gazebo simulation environments
- Create and modify robot models in simulation
- Implement basic robot control in simulation
- Compare and contrast Gazebo and Unity for different applications

## 1. The Importance of Simulation in Robotics

Robot simulation serves several crucial purposes in the development of embodied intelligence:

- **Safety**: Test behaviors without risk of damaging expensive hardware
- **Cost-effectiveness**: Experiment with multiple robot configurations virtually
- **Repeatability**: Conduct controlled experiments with consistent conditions
- **Rapid Prototyping**: Quickly iterate on robot designs and behaviors

## 2. Introduction to Gazebo

Gazebo is a physics-based simulation engine that provides realistic simulation of robots in indoor and outdoor environments. It's tightly integrated with ROS2 and is the standard simulation environment for ROS-based robots.

### Key Features of Gazebo:
- Accurate physics simulation with ODE, Bullet, and Simbody engines
- High-quality rendering with OGRE
- Multiple sensors simulation (cameras, LIDAR, IMUs, etc.)
- Extension via plugins
- Realistic environments with models from Gazebo Model Database

### Installing Gazebo with ROS 2:
Gazebo Harmonic is typically installed with ROS 2 Humble:

```bash
sudo apt install ros-humble-gazebo-*
```

## 3. Setting Up Your First Gazebo Simulation

Let's create a simple robot simulation using the TurtleBot3 as an example:

### Creating a Simple Simulation Launch File:

```xml
<launch>
  <!-- Gazebo simulation -->
  <include file="$(find-pkg-share gazebo_ros)/launch/gazebo.launch.py"/>

  <!-- Spawn robot in Gazebo -->
  <node pkg="gazebo_ros" type="spawn_entity.py" name="spawn_entity" 
        args="-topic robot_description -entity my_robot"/>
  
  <!-- Launch robot state publisher -->
  <node pkg="robot_state_publisher" executable="robot_state_publisher" 
        name="robot_state_publisher">
    <param name="use_sim_time" value="true"/>
  </node>
</launch>
```

### Robot URDF Configuration:
The robot model is defined in a URDF (Unified Robot Description Format) file:

```xml
<?xml version="1.0" ?>
<robot name="simple_robot" xmlns:xacro="http://www.ros.org/wiki/xacro">
  <!-- Base Link -->
  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.5 0.5 0.2"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <box size="0.5 0.5 0.2"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.0"/>
      <inertia ixx="0.1" ixy="0.0" ixz="0.0" iyy="0.1" iyz="0.0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Camera Sensor -->
  <link name="camera_link">
    <visual>
      <geometry>
        <box size="0.05 0.05 0.05"/>
      </geometry>
    </visual>
  </link>
  
  <joint name="camera_joint" type="fixed">
    <parent link="base_link"/>
    <child link="camera_link"/>
    <origin xyz="0.2 0.0 0.1"/>
  </joint>

  <!-- Differential Drive Controller -->
  <gazebo>
    <plugin name="differential_drive" filename="libgazebo_ros_diff_drive.so">
      <left_joint>left_wheel_joint</left_joint>
      <right_joint>right_wheel_joint</right_joint>
      <wheel_separation>0.4</wheel_separation>
      <wheel_diameter>0.2</wheel_diameter>
    </plugin>
  </gazebo>
</robot>
```

## 4. Introduction to Unity for Robotics

Unity provides an alternative simulation environment that excels in visual quality and game-like interactions. The Unity Robotics Hub provides tools for simulating robots and deploying AI models.

### Key Features of Unity for Robotics:
- High-fidelity visual rendering
- ProBuilder for quick environment creation
- ML-Agents for training AI in simulation
- Physics simulation with NVIDIA PhysX
- Integration with ROS via ros-unity-bridge

## 5. NVIDIA Isaac Sim

NVIDIA Isaac Sim runs on top of Omniverse and is specifically designed for AI robotics simulation. It provides:

- High-fidelity physics simulation
- Synthetic data generation capabilities
- Ground truth annotation
- Large-scale multi-robot simulation
- Integration with NVIDIA's AI tools

## 6. Hands-On: Creating a Simple Robot Simulation

### Exercise: Controlling a Robot in Gazebo

1. Create a launch file that starts Gazebo with your robot model
2. Create a controller node that sends velocity commands
3. Run the simulation to see your robot move

```python
import rclpy
from rclpy.node import Node
from geometry_msgs.msg import Twist


class RobotController(Node):
    def __init__(self):
        super().__init__('robot_controller')
        self.publisher = self.create_publisher(Twist, '/cmd_vel', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)

    def timer_callback(self):
        msg = Twist()
        msg.linear.x = 1.0  # Move forward at 1 m/s
        msg.angular.z = 0.2  # Turn right at 0.2 rad/s
        self.publisher.publish(msg)


def main(args=None):
    rclpy.init(args=args)
    controller = RobotController()
    rclpy.spin(controller)
    controller.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
```

## 7. Troubleshooting Common Simulation Issues

- **Performance**: Ensure your system meets requirements; reduce rendering quality if needed
- **Physics**: Tune parameters like step size and solver iterations
- **Synchronization**: Use sim time for consistent behavior

## Summary

Module 2 introduced you to robot simulation environments, specifically Gazebo and Unity, which are essential for developing embodied intelligence applications. You learned how to set up basic simulations and control robots in virtual environments. 

In the next module, we'll explore NVIDIA Isaac Sim in more detail and understand how it serves as the "AI-Robot Brain" for complex robotic applications.