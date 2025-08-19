import "bootstrap/dist/css/bootstrap.min.css";

export default function Awsvpc() {
  return (
    <div className="container my-4">
      <h2 className="text-center mb-4 fw-bold">🌐 AWS VPC Setup</h2>

      {/* 1. VPC */}
      <div className="card shadow mb-3">
        <div className="card-header fw-semibold">1. ✅ What is a VPC?</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            {`VPC (Virtual Private Cloud) is a logically isolated network within AWS.
You can define your own IP address range, subnets, route tables, and gateways.`}
          </pre>
        </div>
      </div>

      {/* 2. Create VPC */}
      <div className="card shadow mb-3">
        <div className="card-header fw-semibold">2. 🔹 Create a VPC</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            {`1. Log in to AWS Management Console
2. Go to Services -> VPC
3. Click "Create VPC"
4. Name: MyVPC
5. IPv4 CIDR block: 10.0.0.0/16
6. IPv6 CIDR block: Optional
7. Tenancy: Default
8. Click "Create VPC"`}
          </pre>
        </div>
      </div>

      {/* 3. Subnets */}
      <div className="card shadow mb-3">
        <div className="card-header fw-semibold">3. 🔹 Create Subnets</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            {`1. Go to Subnets -> Create Subnet
2. Select VPC: MyVPC
3. Subnet name: PublicSubnet1
4. Availability Zone: us-east-1a (example)
5. IPv4 CIDR block: 10.0.1.0/24
6. Repeat for PrivateSubnet1: 10.0.2.0/24`}
          </pre>
        </div>
      </div>

      {/* 4. Internet Gateway */}
      <div className="card shadow mb-3">
        <div className="card-header fw-semibold">4. 🔹 Internet Gateway</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            {`1. Go to Internet Gateways -> Create Internet Gateway
2. Name: MyIGW
3. Attach to VPC: MyVPC
4. Update Route Table for Public Subnet:
   - Destination: 0.0.0.0/0
   - Target: MyIGW`}
          </pre>
        </div>
      </div>

      {/* 5. Route Tables */}
      <div className="card shadow mb-3">
        <div className="card-header fw-semibold">5. 🔹 Route Tables</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            {`- Public Route Table: Routes traffic to IGW
- Private Route Table: Routes traffic via NAT Gateway (optional)
- Associate subnets with appropriate route table`}
          </pre>
        </div>
      </div>

      {/* 6. Security Groups */}
      <div className="card shadow mb-3">
        <div className="card-header fw-semibold">6. 🔹 Security Groups</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            {`- Acts as a virtual firewall for instances
- Example rules:
  - Inbound: TCP 22 (SSH) from your IP
  - Inbound: TCP 80, 443 (HTTP/HTTPS) from 0.0.0.0/0
  - Outbound: All traffic allowed by default`}
          </pre>
        </div>
      </div>

      {/* 7. Summary */}
      <div className="card shadow mb-3">
        <div className="card-header fw-semibold">7. 🔹 Summary</div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              🌐 VPC isolates your AWS resources in a private network
            </li>
            <li className="list-group-item">
              🏷 Create subnets (public/private) and route tables
            </li>
            <li className="list-group-item">
              🔗 Attach Internet Gateway for public subnet internet access
            </li>
            <li className="list-group-item">
              🛡 Configure security groups for traffic control
            </li>
            <li className="list-group-item">
              ⚡ Supports launching EC2, RDS, Lambda inside VPC
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
