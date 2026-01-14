import React, { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/admin/AdminCommon.css";

function AdminAbout() {
  const [data, setData] = useState({
    heroImage: "",
    history: "",
    mission: "",
    vision: "",
    values: [],
    facilities: [{ title: "", image: "" }],
    whyChooseUs: "",
  });

  useEffect(() => {
    API.get("/about")
      .then((res) => {
        if (res.data) setData(res.data);
      })
      .catch(console.error);
  }, []);

  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("image", file);
    const res = await API.post("/about/upload", formData);
    return res.data.imageUrl;
  };

  const handleHeroFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const imageUrl = await uploadImage(file);
      setData({ ...data, heroImage: imageUrl });
    } catch (err) {
      console.error("Upload failed", err);
      alert("Hero image upload failed");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleValuesChange = (index, value) => {
    const newValues = [...data.values];
    newValues[index] = value;
    setData({ ...data, values: newValues });
  };

  const addValue = () => setData({ ...data, values: [...data.values, ""] });

  const handleFacilitiesChange = (index, field, value) => {
    const newFacilities = [...data.facilities];
    newFacilities[index][field] = value;
    setData({ ...data, facilities: newFacilities });
  };

  const addFacility = () =>
    setData({
      ...data,
      facilities: [...data.facilities, { title: "", image: "" }],
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/about", data);
    alert("About page updated");
  };

  return (
    <div className="admin-page">
      <h2>Manage About Page</h2>

      <form className="admin-form" onSubmit={handleSubmit}>
        <div>
          <label>Hero Image</label>
          {data.heroImage && (
            <img
              src={data.heroImage}
              alt="Hero"
              style={{
                maxWidth: "400px",
                height: "200px",
                objectFit: "cover",
                borderRadius: "12px",
                marginTop: "8px",
              }}
            />
          )}
          <input type="file" accept="image/*" onChange={handleHeroFileChange} />
        </div>

        <textarea
          placeholder="History"
          name="history"
          value={data.history}
          onChange={handleChange}
        />
        <textarea
          placeholder="Mission"
          name="mission"
          value={data.mission}
          onChange={handleChange}
        />
        <textarea
          placeholder="Vision"
          name="vision"
          value={data.vision}
          onChange={handleChange}
        />

        <h3>Values</h3>
        {data.values.map((val, idx) => (
          <input
            key={idx}
            value={val}
            onChange={(e) => handleValuesChange(idx, e.target.value)}
          />
        ))}
        <button type="button" onClick={addValue}>
          Add Value
        </button>

        <h3>Facilities</h3>
        {data.facilities.map((fac, idx) => (
          <div key={idx}>
            <input
              placeholder="Title"
              value={fac.title}
              onChange={(e) =>
                handleFacilitiesChange(idx, "title", e.target.value)
              }
            />
            <input
              placeholder="Image URL"
              value={fac.image}
              onChange={(e) =>
                handleFacilitiesChange(idx, "image", e.target.value)
              }
            />

            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                try {
                  const imageUrl = await uploadImage(file);
                  handleFacilitiesChange(idx, "image", imageUrl);
                } catch (err) {
                  console.error("Facility image upload failed", err);
                  alert("Facility image upload failed");
                }
              }}
            />

            {fac.image && (
              <img
                src={fac.image}
                alt={fac.title}
                style={{
                  maxWidth: "200px",
                  height: "120px",
                  objectFit: "cover",
                  borderRadius: "12px",
                  marginTop: "6px",
                }}
              />
            )}
          </div>
        ))}
        <button type="button" onClick={addFacility}>
          Add Facility
        </button>

        <textarea
          placeholder="Why Choose Us"
          name="whyChooseUs"
          value={data.whyChooseUs}
          onChange={handleChange}
        />

        <button type="submit">Save About Page</button>
      </form>
    </div>
  );
}

export default AdminAbout;
