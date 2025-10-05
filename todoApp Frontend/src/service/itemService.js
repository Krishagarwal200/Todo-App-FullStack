export const addItemToServer = async (task, date) => {
  try {
    const response = await fetch("http://localhost:3000/api/todo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ task, date }),
    });

    if (!response.ok) {
      throw new Error(`Failed to add item: ${response.status}`);
    }

    const item = await response.json();
    return mapServerItemToLocalItem(item);
  } catch (error) {
    console.error("Error adding item to server:", error);
    throw error;
  }
};

export const getAllItemsFromServer = async () => {
  try {
    const response = await fetch("http://localhost:3000/api/todo", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch items: ${response.status}`);
    }

    const items = await response.json();
    return items.map(mapServerItemToLocalItem);
  } catch (error) {
    console.error("Error fetching items from server:", error);
    throw error;
  }
};
export const deleteItemFromServer = async (itemId) => {
  try {
    const response = await fetch(`http://localhost:3000/api/todo/${itemId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Failed to delete item: ${response.status}`);
    }

    return itemId;
  } catch (error) {
    console.error("Error deleting item from server:", error);
    throw error;
  }
};

export const markItemCompletedOnServer = async (itemId) => {
  try {
    const response = await fetch(
      `http://localhost:3000/api/todo/${itemId}/completed`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to mark item completed: ${response.status}`);
    }

    const item = await response.json();
    return mapServerItemToLocalItem(item);
  } catch (error) {
    console.error("Error marking item completed:", error);
    throw error;
  }
};

export const mapServerItemToLocalItem = (serverItem) => {
  return {
    id: serverItem._id,
    name: serverItem.task,
    dueDate: serverItem.date,
    completed: serverItem.completed || false,
    createdAt: serverItem.createdAt,
    updatedAt: serverItem.updatedAt,
  };
};
