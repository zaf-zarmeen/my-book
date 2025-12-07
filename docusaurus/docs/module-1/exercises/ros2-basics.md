# Physical AI Lab Exercise: Sensor Integration

## Objective
In this exercise, you will integrate a simulated range sensor (LIDAR) with a robot model and process the sensor data to detect obstacles in the environment.

## Prerequisites
- ROS 2 environment with Gazebo
- Understanding of ROS 2 topics and message types
- Basic knowledge of coordinate systems

## Exercise Steps

### Step 1: Sensor Setup
1. Create a robot model with a LIDAR sensor attached
2. Launch the robot in a Gazebo environment with obstacles

### Step 2: Data Subscription
1. Write a ROS 2 node that subscribes to the LIDAR scan topic
2. Process the incoming sensor_msgs/LaserScan messages

### Step 3: Obstacle Detection
1. Implement a basic obstacle detection algorithm
2. Identify objects within a certain distance threshold

### Step 4: Visualization
1. Use RViz2 to visualize the sensor data
2. Mark detected obstacles in the environment

## Sample Code

<details>
<summary>Python Sensor Processing Node</summary>

```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan
from std_msgs.msg import String


class ObstacleDetector(Node):
    def __init__(self):
        super().__init__('obstacle_detector')
        self.subscription = self.create_subscription(
            LaserScan,
            '/laser_scan',  # Replace with your robot's LIDAR topic
            self.laser_callback,
            10)
        self.publisher = self.create_publisher(String, 'obstacle_alert', 10)
        self.distance_threshold = 1.0  # meters

    def laser_callback(self, msg):
        # Check for obstacles within threshold distance
        ranges = msg.ranges
        min_distance = min(ranges)
        
        if min_distance < self.distance_threshold:
            alert_msg = String()
            alert_msg.data = f'Obstacle detected at {min_distance:.2f}m'
            self.publisher.publish(alert_msg)
            self.get_logger().info(f'Obstacle detected at {min_distance:.2f}m')
        else:
            self.get_logger().info(f'Clear path: closest obstacle at {min_distance:.2f}m')


def main(args=None):
    rclpy.init(args=args)
    detector = ObstacleDetector()
    rclpy.spin(detector)
    detector.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
```
</details>

<details>
<summary>Interactive Code Exercise</summary>

<BrowserOnly>
  {() => {
    const CodeExample = require('@site/src/components/CodeExample/CodeExample.js').default;
    return (
      <CodeExample
        code={`import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan
from std_msgs.msg import String

class ObstacleDetector(Node):
    def __init__(self):
        super().__init__('obstacle_detector')
        self.subscription = self.create_subscription(
            LaserScan,
            '/laser_scan',  # Replace with your robot's LIDAR topic
            self.laser_callback,
            10)
        self.publisher = self.create_publisher(String, 'obstacle_alert', 10)
        self.distance_threshold = 1.0  # meters

    def laser_callback(self, msg):
        # Check for obstacles within threshold distance
        ranges = msg.ranges
        min_distance = min(ranges)
        
        if min_distance < self.distance_threshold:
            alert_msg = String()
            alert_msg.data = f'Obstacle detected at {min_distance:.2f}m'
            self.publisher.publish(alert_msg)
            self.get_logger().info(f'Obstacle detected at {min_distance:.2f}m')
        else:
            self.get_logger().info(f'Clear path: closest obstacle at {min_distance:.2f}m')`}
        language="python"
        title="Obstacle Detection Algorithm"
      />
    );
  }}
</BrowserOnly>
</details>

## Exercise Questions

1. How does the update rate of your LIDAR sensor affect obstacle detection?
2. What are the advantages and limitations of using LIDAR vs. camera for obstacle detection?
3. How would you modify the algorithm to handle dynamic obstacles?
4. What is the maximum range of your simulated LIDAR? How does this compare to real sensors?

## Deliverable
Submit a report with:
1. Code for your obstacle detection node
2. Analysis of sensor performance in different scenarios
3. Answers to the exercise questions

## Evaluation Criteria
- Obstacle detection works correctly (70%)
- Code is well-structured and commented (20%)
- Report addresses all questions (10%)

## Additional Resources
- [ROS 2 Sensors Tutorial](https://docs.ros.org/en/humble/Tutorials/Beginner-Client-Libraries/Using-Substitutions.html)
- [LaserScan Message Definition](https://docs.ros.org/en/humble/p sensor_msgs/msg/LaserScan.html)
- [Gazebo Sensor Integration Guide](https://classic.gazebosim.org/tutorials?tut=ros2_lidar&cat=connect_ros)