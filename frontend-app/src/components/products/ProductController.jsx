import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldLabel, FieldDescription } from "../ui/field";
import { useEffect, useState } from "react";
import { Textarea } from "../ui/textarea";

import api from "@/api/AxiosApi";
function ProductController({ setShow, categories, fetchProducts }) {
  const [form, setForm] = useState({});
  const [categoryValue, setCategoryValue] = useState(null);

  //   get form
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
  const handleImageChange = (e) => {
    console.log(e.target);
  };

  const handleCategoryChange = (value) => {
    setCategoryValue(value);
    const selectedCategory = categories.find(
      (item) => String(item.name) === value,
    );
    setForm((prev) => ({
      ...prev,
      category_id: selectedCategory?.id,
    }));
  };
  console.log(form);
  //  send data function

  const handleSubmit = async () => {
    try {
      const res = await api.post(`/products`, form);
      console.log(res);
      fetchProducts();
      setForm({});
    } catch (error) {
      console.log(error.response?.data);
    }
  };
  return (
    <div>
      <h1 className="text-lg font-bold">Add Product</h1>
      <Field className="mb-2">
        <FieldLabel htmlFor="input-name">
          Name <span className="text-destructive">*</span>
        </FieldLabel>
        <Input
          id="input-name"
          name="name"
          type="text"
          placeholder="Enter product name.."
          onChange={handleOnChange}
        />

        <FieldLabel htmlFor="input-price">
          Price <span className="text-destructive">*</span>
        </FieldLabel>
        <Input
          name="price"
          id="input-price"
          type="number"
          placeholder="Enter product price.."
          onChange={handleOnChange}
        />

        <FieldLabel htmlFor="input-stock">
          Stock <span className="text-destructive">*</span>
        </FieldLabel>
        <Input
          onChange={handleOnChange}
          id="input-stock"
          name="stock"
          type="number"
          placeholder="Enter quality.."
        />

        <FieldLabel htmlFor="input-description">Description</FieldLabel>
        <Textarea
          onChange={handleOnChange}
          id="textarea-message"
          name="description"
          placeholder="Type your message here."
        />

        <FieldLabel htmlFor="image">Image</FieldLabel>
        <Input
          id="image"
          name="image"
          type="file"
          onChange={handleImageChange}
        />
        <FieldDescription>Select a picture to upload.</FieldDescription>

        <Combobox
          items={categories}
          value={categoryValue}
          onValueChange={handleCategoryChange}
        >
          <ComboboxInput placeholder="Select a Category" />
          <ComboboxContent>
            <ComboboxEmpty>No items found.</ComboboxEmpty>
            <ComboboxList>
              {(item) => (
                <ComboboxItem
                  key={item.id}
                  value={item.name}
                  name="category_id"
                >
                  {item.name}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
      <Button
        className="bg-sky-500 hover:scale-105 duration-300 transition cursor-pointer "
        onClick={handleSubmit}
      >
        Add
      </Button>
      <Button
        className="bg-red-500 hover:scale-105 duration-300 transition cursor-pointer "
        onClick={() => {
          setShow(false);
        }}
      >
        Cancel
      </Button>
    </div>
  );
}

export default ProductController;
