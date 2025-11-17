export const getAllTask = (req, res) => {
    res.status(200).send("You have 10 task");
};

export const createTask = (req, res) => {
    res.status(201).json({message: "You post success!"});
};

export const updateTask = (req, res) => {
    res.status(200).json({message: "You put update success!"});
};

export const deleteTask = (req, res) => {
    res.status(200).json({message: "You delete success!"});
};