import { useState } from "react";
import axios from "axios";

export default function AddRestaurant() {
  const [form, setForm] = useState({
    name: "",
    cuisine: "",
    rating: "",
    deliveryTime: "",
    deliveryFee: "",
    image: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/restaurants", form);

      alert("Restaurant added successfully!");

      // reset form
      setForm({
        name: "",
        cuisine: "",
        rating: "",
        deliveryTime: "",
        deliveryFee: "",
        image: "",
        description: ""
      });

    } catch (error) {
      console.log(error);
      alert("Error adding restaurant");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Add Restaurant</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} value={form.name} />
        <input name="cuisine" placeholder="Cuisine" onChange={handleChange} value={form.cuisine} />
        <input name="rating" placeholder="Rating" onChange={handleChange} value={form.rating} />
        <input name="deliveryTime" placeholder="Delivery Time" onChange={handleChange} value={form.deliveryTime} />
        <input name="deliveryFee" placeholder="Delivery Fee" onChange={handleChange} value={form.deliveryFee} />
        <input name="image" placeholder="Image (emoji)" onChange={handleChange} value={form.image} />
        <textarea name="description" placeholder="Description" onChange={handleChange} value={form.description}></textarea>

        <button type="submit">Add Restaurant</button>
      </form>
    </div>
  );
}