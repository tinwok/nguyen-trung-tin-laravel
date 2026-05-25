import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import { Field, FieldLabel, FieldDescription } from "../ui/field";
import { useEffect, useState } from "react";
import { Textarea } from "../ui/textarea";
import api from "@/api/AxiosApi";
import { useNavigate } from "react-router-dom";
function ProductController({ isEdit, product }) {
  const [errorsMsg, setErrorMsg] = useState({});
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  // Lấy dữ liệu của Categories render ra giao diện khi edit
  const fetchCategories = async () => {
    const res = await api.get(`/categories`);
    setCategories(res.data.data);
  };
  useEffect(() => {
    fetchCategories();
  }, []);
  const emptyForm = {
    name: "",
    price: "",
    stock: "",
    description: "",
    category_id: "",
    image: null,
  };
  const [form, setForm] = useState(emptyForm);
  const [categoryValue, setCategoryValue] = useState(null);

  // check co phai edit khong
  useEffect(() => {
    if (isEdit && product) {
      setForm({
        name: product.name || "",
        price: parseInt(product.price),
        stock: product.stock || "",
        description: product.description || "",
        category_id: product.category_id || "",
        image: null,
      });
      setCategoryValue(product.category?.name || "");
    }
  }, [isEdit, product]);
  //   get form
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    errorsMsg[name] = null;
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    setForm((prev) => ({
      ...prev,
      image: file,
    }));
  };

  // xử lí hàm category lấy được id và trả về name để render
  const handleCategoryChange = (value) => {
    setCategoryValue(value);
    console.log(value);

    const selectedCategory = categories.find((item) => item.name === value);
    setForm((prev) => ({
      ...prev,
      category_id: selectedCategory?.id,
    }));
  };

  //  Hàm gửi data đi

  const handleSubmit = async () => {
    try {
      const formData = new FormData();

      formData.append("name", form.name || "");
      formData.append("price", form.price || "");
      formData.append("stock", form.stock || "");
      formData.append("description", form.description || "");
      formData.append("category_id", form.category_id || "");

      if (form.image) {
        formData.append("image", form.image);
      }

      if (isEdit) {
        const res = await api.put(`/products/${product.id}`, formData);
        console.log(res);
        navigate(-1);
      } else {
        await api.post("/products", formData);
      }
    } catch (error) {
      const errors = error.response?.data.errors;
      setErrorMsg(errors);
    }
  };

  return (
    <div>
      <h1 className="text-lg font-bold">
        {isEdit ? "Edit Product" : "Add Product"}
      </h1>
      <Field className="mb-2">
        <FieldLabel htmlFor="input-name">
          Name <span className="text-destructive">*</span>
        </FieldLabel>
        <Input
          id="input-name"
          name="name"
          value={form.name}
          type="text"
          placeholder="Enter product name.."
          onChange={handleOnChange}
        />
        <FieldDescription className="text-red-500">
          {errorsMsg?.name}
        </FieldDescription>

        <FieldLabel htmlFor="input-price">
          Price <span className="text-destructive">*</span>
        </FieldLabel>
        <Input
          value={form.price}
          name="price"
          id="input-price"
          type="number"
          placeholder="Enter product price.."
          onChange={handleOnChange}
        />
        <FieldDescription className="text-red-500">
          {errorsMsg?.price}
        </FieldDescription>

        <FieldLabel htmlFor="input-stock">
          Stock <span className="text-destructive">*</span>
        </FieldLabel>
        <Input
          value={form.stock}
          onChange={handleOnChange}
          id="input-stock"
          name="stock"
          type="number"
          placeholder="Enter quality.."
        />
        <FieldDescription className="text-red-500">
          {errorsMsg?.stock}
        </FieldDescription>

        <FieldLabel htmlFor="input-description">Description</FieldLabel>
        <Textarea
          value={form.description}
          onChange={handleOnChange}
          id="textarea-message"
          name="description"
          placeholder="Type your message here."
        />
        <FieldDescription className="text-red-500">
          {errorsMsg?.description}
        </FieldDescription>

        <FieldLabel htmlFor="image">Image</FieldLabel>
        <Input
          id="image"
          name="image"
          type="file"
          onChange={handleImageChange}
        />
        <FieldDescription>Select a picture to upload.</FieldDescription>
        <FieldDescription className="text-red-500">
          {errorsMsg?.image}
        </FieldDescription>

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
        <FieldDescription className="text-red-500">
          {errorsMsg?.category_id}
        </FieldDescription>
      </Field>
      <Button
        className="bg-sky-500 hover:scale-105 duration-300 transition cursor-pointer "
        onClick={handleSubmit}
        type="button"
      >
        {isEdit ? "Save " : "Add "}
      </Button>
      <Button
        className="bg-red-500 hover:scale-105 duration-300 transition cursor-pointer "
        type="button"
        onClick={() => {
          setForm(emptyForm);
        }}
      >
        Reset
      </Button>
    </div>
  );
}

export default ProductController;
