package project.learning.tasktracker.operation;

import project.learning.tasktracker.model.Task;
import project.learning.tasktracker.repository.TaskRepository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import project.learning.tasktracker.dto.TaskDto;

@Service    
public class TaskOperation {
    @Autowired
    private TaskRepository taskRepository;


    public String addTask(TaskDto taskDto){
        Task task = new Task();
        task.setTaskName(taskDto.getTaskTitle());
        task.setDescription(taskDto.getTaskDescription());
        task.setTaskDueDate(taskDto.getDueDate());
        task.setTaskStatus("PENDING");
        task.setWkfStatus("Active");
        taskRepository.save(task);
        return "Task added successfully";
    }

    public List<TaskDto> fetchAllTasks(){
       List<TaskDto> taskList = new ArrayList<>();
       taskRepository.findAll().forEach(x->{
            if(x.getWkfStatus().equals("Active")){
                TaskDto taskDto = new TaskDto();
                taskDto.setId(x.getId());
                taskDto.setTaskTitle(x.getTaskName());
                taskDto.setTaskDescription(x.getDescription());
                taskDto.setDueDate(x.getTaskDueDate());
                taskDto.setStatus(x.getTaskStatus());
                taskList.add(taskDto);
            }
       });
       return taskList;
    }

    public String updateTask(TaskDto taskDto){
        Optional<Task> task = taskRepository.findById(taskDto.getId());
        if(task.isPresent()){
            Task existingTask = task.get();
            existingTask.setTaskName(taskDto.getTaskTitle());
            existingTask.setDescription(taskDto.getTaskDescription());
            existingTask.setTaskDueDate(taskDto.getDueDate());
            existingTask.setTaskStatus(taskDto.getStatus());
            taskRepository.save(existingTask);
            return "Task updated successfully";
        } else {
            return "Task not found";
        }   
    }

    public String deleteTask(int taskId){
        Optional<Task> task = taskRepository.findById(taskId);
        if(task.isPresent()){
            Task existingTask = task.get();
            existingTask.setWkfStatus("Inactive");
            taskRepository.save(existingTask);
            return "Task deleted successfully";
        } else {
            return "Task not found";
        }   
    }
    @Transactional
    public String markTaskAsCompleted(int taskId){
        taskRepository.updateStatusById("COMPLETED", taskId);
        return "Task marked as completed successfully";
    }
}
