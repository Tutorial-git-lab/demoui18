import "bootstrap/dist/css/bootstrap.min.css";

function EmployeeViewModal({
  employee,
  onClose,
  countries,
  states,
  districts,
}) {
  const countryName =
    countries.find((c) => c.id === employee.countryId)?.name || "-";
  const stateName = states.find((s) => s.id === employee.stateId)?.name || "-";
  const districtName =
    districts.find((d) => d.id === employee.districtId)?.name || "-";

  return (
    <div
      className="modal fade show"
      style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content shadow">
          {/* Modal Header */}
          <div className="modal-header bg-success text-white">
            <h5 className="modal-title">Employee Details</h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
            ></button>
          </div>

          {/* Modal Body */}
          <div className="modal-body">
            <div className="row g-3">
              <div className="col-md-6">
                <p>
                  <strong>Name:</strong> {employee.firstName}{" "}
                  {employee.middleName} {employee.lastName}
                </p>
                <p>
                  <strong>Email:</strong> {employee.email}
                </p>
                <p>
                  <strong>Mobile:</strong> {employee.mobile}
                </p>
                <p>
                  <strong>Address:</strong> {employee.address}
                </p>
              </div>

              <div className="col-md-6">
                <p>
                  <strong>Country:</strong> {countryName}
                </p>
                <p>
                  <strong>State:</strong> {stateName}
                </p>
                <p>
                  <strong>District:</strong> {districtName}
                </p>
                <p>
                  <strong>Gender:</strong> {employee.gender}
                </p>
                <p>
                  <strong>Religion:</strong> {employee.religion || "-"}
                </p>
              </div>

              <div className="col-md-6">
                <p>
                  <strong>Languages:</strong>{" "}
                  {employee.languages?.join(", ") || "-"}
                </p>
              </div>

              <div className="col-md-6">
                <p>
                  <strong>Qualifications:</strong>{" "}
                  {employee.qualifications?.join(", ") || "-"}
                </p>
              </div>

              {employee.image && (
                <div className="col-12 text-center">
                  <p>
                    <strong>Image:</strong>
                  </p>
                  <img
                    src={URL.createObjectURL(employee.image)}
                    alt="Employee"
                    className="img-thumbnail"
                    style={{ maxWidth: "180px" }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeViewModal;
