import "bootstrap/dist/css/bootstrap.min.css";

function EmployeeModal({
  title,
  formData,
  setFormData,
  onSave,
  onCancel,
  countries,
  states,
  districts,
  qualifications,
}) {
  const filteredStates = states.filter(
    (s) => s.countryId === formData.countryId
  );
  const filteredDistricts = districts.filter(
    (d) => d.stateId === formData.stateId
  );

  return (
    <div
      className="modal fade show"
      style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content shadow">
          {/* Modal Header */}
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">{title}</h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onCancel}
            ></button>
          </div>

          {/* Modal Body */}
          <div className="modal-body">
            <div className="row g-3">
              {/* Name Fields */}
              {["firstName", "middleName", "lastName"].map((field, idx) => (
                <div className="col-md-4" key={idx}>
                  <input
                    type="text"
                    className="form-control"
                    placeholder={field
                      .replace(/([A-Z])/g, " $1")
                      .replace(/^./, (str) => str.toUpperCase())}
                    value={formData[field]}
                    onChange={(e) =>
                      setFormData({ ...formData, [field]: e.target.value })
                    }
                  />
                </div>
              ))}

              {/* Address, Email, Mobile */}
              {["address", "email", "mobile"].map((field, idx) => (
                <div className="col-md-4" key={idx}>
                  <input
                    type={field === "email" ? "email" : "text"}
                    className="form-control"
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    value={formData[field]}
                    onChange={(e) =>
                      setFormData({ ...formData, [field]: e.target.value })
                    }
                  />
                </div>
              ))}

              {/* Country */}
              <div className="col-md-4">
                <label className="form-label">Country</label>
                <select
                  className="form-select"
                  value={formData.countryId}
                  onChange={(e) => {
                    const selected = parseInt(e.target.value);
                    setFormData({
                      ...formData,
                      countryId: selected,
                      stateId: "",
                      districtId: "",
                    });
                  }}
                >
                  <option value="">Select Country</option>
                  {countries.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* State */}
              <div className="col-md-4">
                <label className="form-label">State</label>
                <select
                  className="form-select"
                  value={formData.stateId}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      stateId: parseInt(e.target.value),
                      districtId: "",
                    })
                  }
                  disabled={!formData.countryId}
                >
                  <option value="">Select State</option>
                  {filteredStates.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* District */}
              <div className="col-md-4">
                <label className="form-label">District</label>
                <select
                  className="form-select"
                  value={formData.districtId}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      districtId: parseInt(e.target.value),
                    })
                  }
                  disabled={!formData.stateId}
                >
                  <option value="">Select District</option>
                  {filteredDistricts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Qualifications */}
              <div className="col-md-4">
                <label className="form-label">Qualifications</label>
                <div className="dropdown">
                  <button
                    className="form-control text-start dropdown-toggle"
                    type="button"
                    data-bs-toggle="dropdown"
                  >
                    {formData.qualifications.length === 0
                      ? "Select qualifications"
                      : formData.qualifications.join(", ")}
                  </button>
                  <ul
                    className="dropdown-menu p-2"
                    style={{ minWidth: "220px" }}
                  >
                    {qualifications.map((q) => (
                      <li key={q}>
                        <label className="form-check-label d-flex align-items-center">
                          <input
                            type="checkbox"
                            className="form-check-input me-2"
                            checked={formData.qualifications.includes(q)}
                            onChange={() => {
                              const exists =
                                formData.qualifications.includes(q);
                              setFormData({
                                ...formData,
                                qualifications: exists
                                  ? formData.qualifications.filter(
                                      (x) => x !== q
                                    )
                                  : [...formData.qualifications, q],
                              });
                            }}
                          />
                          {q}
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Gender */}
              <div className="col-md-4">
                <label className="form-label">Gender</label>
                <div className="d-flex gap-3 mt-1">
                  {["Male", "Female"].map((g) => (
                    <div key={g} className="form-check">
                      <input
                        type="radio"
                        className="form-check-input"
                        name="gender"
                        id={`gender-${g}`}
                        value={g}
                        checked={formData.gender === g}
                        onChange={() => setFormData({ ...formData, gender: g })}
                      />
                      <label className="form-check-label">{g}</label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="col-md-4">
                <label className="form-label">Languages</label>
                <div className="d-flex gap-3 flex-wrap mt-1">
                  {["Hindi", "English", "Other"].map((l) => (
                    <div key={l} className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id={`lang-${l}`}
                        checked={formData.languages.includes(l)}
                        onChange={() => {
                          const exists = formData.languages.includes(l);
                          setFormData({
                            ...formData,
                            languages: exists
                              ? formData.languages.filter((x) => x !== l)
                              : [...formData.languages, l],
                          });
                        }}
                      />
                      <label className="form-check-label">{l}</label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image Upload */}
              <div className="col-md-12">
                <label className="form-label">Upload Image</label>
                <input
                  type="file"
                  className="form-control"
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.files[0] })
                  }
                />
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={onSave}>
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeModal;
