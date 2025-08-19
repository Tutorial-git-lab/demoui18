import { useEffect } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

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
  // Prevent background scroll when modal is open
  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => document.body.classList.remove("modal-open");
  }, []);

  return (
    <div
      className="modal fade show"
      style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-xl modal-dialog-centered">
        <div className="modal-content shadow-lg rounded-3 border-0">
          {/* HEADER */}
          <div className="modal-header bg-gradient bg-primary text-white">
            <h5 className="modal-title fw-bold">
              <i className="bi bi-person-lines-fill me-2"></i>
              {title}
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onCancel}
            ></button>
          </div>

          {/* BODY */}
          <div className="modal-body">
            <div className="row g-3">
              {/* Name Section */}
              <div className="col-md-4">
                <label className="form-label">First Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Middle Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.middleName}
                  onChange={(e) =>
                    setFormData({ ...formData, middleName: e.target.value })
                  }
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Last Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                />
              </div>

              {/* Address, Email, Mobile */}
              <div className="col-md-6">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Mobile</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.mobile}
                  onChange={(e) =>
                    setFormData({ ...formData, mobile: e.target.value })
                  }
                />
              </div>

              {/* Dropdowns */}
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
                      stateId:
                        states.find((s) => s.countryId === selected)?.id || "",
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

              <div className="col-md-4">
                <label className="form-label">State</label>
                <select
                  className="form-select"
                  value={formData.stateId}
                  onChange={(e) => {
                    const selected = parseInt(e.target.value);
                    setFormData({
                      ...formData,
                      stateId: selected,
                      districtId:
                        districts.find((d) => d.stateId === selected)?.id || "",
                    });
                  }}
                >
                  <option value="">Select State</option>
                  {states
                    .filter((s) => s.countryId === formData.countryId)
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                </select>
              </div>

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
                >
                  <option value="">Select District</option>
                  {districts
                    .filter((d) => d.stateId === formData.stateId)
                    .map((d) => (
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
                    className="form-control text-start"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    {formData.qualifications.length === 0
                      ? "Select qualifications"
                      : formData.qualifications.join(", ")}
                  </button>
                  <ul className="dropdown-menu p-2">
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
                <div className="d-flex gap-3">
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
                      <label
                        className="form-check-label fw-semibold text-primary"
                        htmlFor={`gender-${g}`}
                      >
                        {g}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="col-md-4">
                <label className="form-label">Languages</label>
                <div className="d-flex gap-3 flex-wrap">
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
                      <label
                        className="form-check-label fw-semibold text-success"
                        htmlFor={`lang-${l}`}
                      >
                        {l}
                      </label>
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

          {/* FOOTER */}
          <div className="modal-footer">
            <button className="btn btn-secondary btn-sm" onClick={onCancel}>
              <i className="bi bi-x-circle me-1"></i> Cancel
            </button>
            <button className="btn btn-success btn-sm" onClick={onSave}>
              <i className="bi bi-check-circle me-1"></i> Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeModal;
