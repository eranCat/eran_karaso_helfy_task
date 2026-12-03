class Task {
    constructor({
        id,
        title,
        description,
        priority = 'medium',
        completed = false,
        createdAt = new Date(),
    }) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.completed = completed;
        this.createdAt = createdAt;
    }
}

module.exports = Task;
