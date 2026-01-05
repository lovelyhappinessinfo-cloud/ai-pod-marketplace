export async function generateProduct(prompt) {
  const res = await fetch("http://localhost:4000/generate-product", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt }),
  });

  return res.json();
}
