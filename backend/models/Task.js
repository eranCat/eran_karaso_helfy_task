class Task {
    constructor({
        id,
        title,
        description,
        completed = false,
        createdAt = new Date(),
        priority = 'medium',
    }) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.completed = completed;
        this.createdAt = createdAt;
        this.priority = priority;
    }
}

module.exports = Task;
