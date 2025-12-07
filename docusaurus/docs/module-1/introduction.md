# Module 1: Robotic Nervous System (ROS 2)

## Introduction to Physical AI Foundations & Sensor Systems

Welcome to Module 1, where we'll establish the foundation for understanding embodied intelligence through the Robot Operating System 2 (ROS 2). This module covers the essential concepts of physical AI and sensor systems that form the backbone of robot perception and interaction.

## Learning Objectives

By the end of this module, you will be able to:
- Understand the principles of embodied intelligence and physical AI
- Explain the architecture and concepts of ROS 2
- Identify different types of robot sensors and their applications
- Create basic ROS 2 nodes and understand message passing
- Implement simple sensor data processing

## 1. Principles of Physical AI

Physical AI represents the integration of AI algorithms with physical systems, enabling machines to interact intelligently with the real world. Unlike traditional AI that operates in virtual environments, physical AI must contend with the complexity, uncertainty, and dynamics of the physical world.

### Key Components of Physical AI:

1. **Perception**: Gathering information about the environment through sensors
2. **Cognition**: Processing and interpreting sensory information
3. **Action**: Executing physical behaviors based on processed information
4. **Learning**: Improving performance through experience and interaction

## 2. Introduction to ROS 2

The Robot Operating System 2 (ROS 2) provides a framework for writing robot software. Despite its name, ROS 2 is not an operating system but rather a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robot platforms.

### ROS 2 Architecture:

ROS 2 uses a distributed architecture where computation is performed in nodes. Nodes communicate with each other using several different methods:

- **Topics**: For streaming data between nodes using a publish-subscribe pattern
- **Services**: For remote procedure calls between nodes using a request-response pattern
- **Actions**: For communicating tasks that take a long time to complete

## 3. Sensor Systems Overview

Robots perceive their environment through sensors. Understanding different sensor types and their characteristics is crucial for developing embodied intelligence applications.

### Common Robot Sensors:

1. **Range Sensors**: LIDAR, ultrasonic sensors, infrared sensors
2. **Cameras**: RGB, stereo, depth cameras
3. **Inertial Sensors**: Accelerometers, gyroscopes, IMUs
4. **Force/Torque Sensors**: For measuring interaction forces
5. **GPS and Localization Sensors**: For position determination

## 4. Hands-On: Creating Your First ROS 2 Node

In the following exercises, you'll create and run basic ROS 2 nodes to understand the publish-subscribe communication pattern.

<details>
<summary>Python Publisher Node Example</summary>

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String


class MinimalPublisher(Node):

    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello Robot: %d' % self.i
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)
        self.i += 1


def main(args=None):
    rclpy.init(args=args)
    minimal_publisher = MinimalPublisher()
    rclpy.spin(minimal_publisher)
    minimal_publisher.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
```
</details>

<details>
<summary>Python Subscriber Node Example</summary>

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String


class MinimalSubscriber(Node):

    def __init__(self):
        super().__init__('minimal_subscriber')
        self.subscription = self.create_subscription(
            String,
            'topic',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info('I heard: "%s"' % msg.data)


def main(args=None):
    rclpy.init(args=args)
    minimal_subscriber = MinimalSubscriber()
    rclpy.spin(minimal_subscriber)
    minimal_subscriber.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
```
</details>

<details>
<summary>C++ Publisher Node Example</summary>

```cpp
#include <chrono>
#include <functional>
#include <memory>
#include <string>
#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"

using namespace std::chrono_literals;

class MinimalPublisher : public rclcpp::Node
{
public:
  MinimalPublisher()
  : Node("minimal_publisher"), count_(0)
  {
    publisher_ = this->create_publisher<std_msgs::msg::String>("topic", 10);
    timer_ = this->create_wall_timer(
      500ms, std::bind(&MinimalPublisher::timer_callback, this));
  }

private:
  void timer_callback()
  {
    auto message = std_msgs::msg::String();
    message.data = "Hello Robot: " + std::to_string(count_++);
    RCLCPP_INFO(this->get_logger(), "Publishing: '%s'", message.data.c_str());
    publisher_->publish(message);
  }
  rclcpp::TimerBase::SharedPtr timer_;
  rclcpp::Publisher<std_msgs::msg::String>::SharedPtr publisher_;
  size_t count_;
};

int main(int argc, char * argv[])
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<MinimalPublisher>());
  rclcpp::shutdown();
  return 0;
}
```
</details>

<details>
<summary>C++ Subscriber Node Example</summary>

```cpp
#include <memory>
#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"

class MinimalSubscriber : public rclpp::Node
{
public:
  MinimalSubscriber()
  : Node("minimal_subscriber")
  {
    subscription_ = this->create_subscription<std_msgs::msg::String>(
      "topic", 10,
      [this](const std_msgs::msg::String::SharedPtr msg) {
        RCLCPP_INFO(this->get_logger(), "I heard: '%s'", msg->data.c_str());
      });
  }

private:
  rclcpp::Subscription<std_msgs::msg::String>::SharedPtr subscription_;
};

int main(int argc, char * argv[])
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<MinimalSubscriber>());
  rclcpp::shutdown();
  return 0;
}
```
</details>

### Running the Example:
1. Source your ROS 2 installation: `source /opt/ros/humble/setup.bash`
2. Run the publisher: `python3 publisher.py`
3. In a new terminal, run the subscriber: `python3 subscriber.py`

You should see the publisher sending messages and the subscriber receiving them.

### Interactive Code Example
<BrowserOnly>
  {() => {
    const CodeExample = require('@site/src/components/CodeExample/CodeExample.js').default;
    return (
      <CodeExample
        code={`import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalPublisher(Node):
    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello Robot: %d' % self.i
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)
        self.i += 1`}
        language="python"
        title="ROS 2 Publisher Node"
      />
    );
  }}
</BrowserOnly>

## Summary

Module 1 introduced the foundational concepts of physical AI and the ROS 2 framework that will be used throughout this textbook. You learned about sensor systems and created your first ROS 2 nodes using the publisher-subscriber pattern.

In the next module, we'll explore simulation environments where you can apply these concepts in a virtual setting before moving to physical robots.