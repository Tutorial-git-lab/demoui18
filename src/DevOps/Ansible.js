import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Ansible() {
  return (
    <div className="container my-5">
      {/* Title */}
      <h2 className="text-center fw-bold mb-4">⚙️ Ansible Setup Guide</h2>

      {/* Section 1: Prerequisites */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title">1. ✅ Prerequisites</h5>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              Windows/Linux machine (control node)
            </li>
            <li className="list-group-item">Python 3.x installed</li>
            <li className="list-group-item">SSH access to managed nodes</li>
            <li className="list-group-item">Administrative privileges</li>
          </ul>
        </div>
      </div>

      {/* Section 2: Install Linux */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title">2. 🔹 Install Ansible (Linux)</h5>
          <pre className="bg-light p-3 rounded">
            <code>
              {`sudo apt update && sudo apt upgrade -y
sudo apt install ansible -y
ansible --version`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 3: Install Windows */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title">
            3. 🔹 Install Ansible on Windows (via WSL)
          </h5>
          <pre className="bg-light p-3 rounded">
            <code>
              {`wsl --install -d Ubuntu
sudo apt update && sudo apt upgrade -y
sudo apt install ansible -y
ansible --version`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 4: Configure Hosts */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title">4. 🔹 Configure Hosts</h5>
          <pre className="bg-light p-3 rounded">
            <code>
              {`sudo nano /etc/ansible/hosts

[webservers]
192.168.1.10
192.168.1.11

[dbservers]
192.168.1.20`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 5: Test Connectivity */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title">5. 🔹 Test Connectivity</h5>
          <pre className="bg-light p-3 rounded">
            <code>
              {`ansible all -m ping
ansible webservers -m ping`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 6: Playbook */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title">6. 🔹 Create Playbook</h5>
          <pre className="bg-light p-3 rounded">
            <code>
              {`nano nginx_setup.yml

---
- name: Install Nginx on webservers
  hosts: webservers
  become: yes
  tasks:
    - name: Install Nginx
      apt:
        name: nginx
        state: present
    - name: Start Nginx service
      service:
        name: nginx
        state: started`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 7: Run Playbook */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title">7. 🔹 Run Playbook</h5>
          <pre className="bg-light p-3 rounded">
            <code>
              {`ansible-playbook nginx_setup.yml

ssh user@192.168.1.10
systemctl status nginx`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 8: Summary */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title">8. 🔹 Summary</h5>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              ⚡ Ansible installed and verified
            </li>
            <li className="list-group-item">🌐 Hosts configured</li>
            <li className="list-group-item">✅ Connectivity tested</li>
            <li className="list-group-item">
              📝 Playbook executed successfully
            </li>
            <li className="list-group-item">🔧 Ready for automation</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
