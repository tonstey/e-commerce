export const createComment = async (comment) => {
  if (
    !comment.productID ||
    !comment.userID ||
    !comment.reviewDescription ||
    !comment.reviewName ||
    !comment.rating
  ) {
    return { success: false, message: "Missing Product ID" };
  }

  const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/comments/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(comment),
  });

  const data = await res.json();

  if (!data.success) {
    return { success: false, message: data.message };
  }

  return { success: true, message: "Comment created successfully" };
};
