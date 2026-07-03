import React, { useContext } from 'react';
import { Row, Col, Card, Table } from 'react-bootstrap';
import { DataContext } from '../../context/DataContext';

const Dashboard = () => {
  const { stats, areaStats } = useContext(DataContext);

  return (
    <div>
      <div className="mb-4">
        <h3 className="fw-bold text-primary mb-1">Dashboard</h3>
        <p className="text-muted small mb-0">Rizwan Internet Provider - VeloxRiz Recovery Management System</p>
      </div>

      {/* ⚠️ Dashboard Alert Cards */}
      <Row className="mb-4 g-3">
        {stats.expiringToday > 0 && (
          <Col lg={3} md={6} sm={12}>
            <Card className="border-warning bg-warning bg-opacity-10 shadow-sm h-100">
              <Card.Body className="text-center">
                <h3 className="text-warning fw-bold">{stats.expiringToday}</h3>
                <p className="mb-0 fw-medium">Expiring Today</p>
              </Card.Body>
            </Card>
          </Col>
        )}

        {stats.expiringTomorrow > 0 && (
          <Col lg={3} md={6} sm={12}>
            <Card className="border-info bg-info bg-opacity-10 shadow-sm h-100">
              <Card.Body className="text-center">
                <h3 className="text-info fw-bold">{stats.expiringTomorrow}</h3>
                <p className="mb-0 fw-medium">Expiring Tomorrow</p>
              </Card.Body>
            </Card>
          </Col>
        )}

        {stats.expiredCustomers > 0 && (
          <Col lg={3} md={6} sm={12}>
            <Card className="border-danger bg-danger bg-opacity-10 shadow-sm h-100">
              <Card.Body className="text-center">
                <h3 className="text-danger fw-bold">{stats.expiredCustomers}</h3>
                <p className="mb-0 fw-medium">Expired Customers</p>
              </Card.Body>
            </Card>
          </Col>
        )}

        {stats.pendingCustomers > 0 && (
          <Col lg={3} md={6} sm={12}>
            <Card className="border-danger bg-danger bg-opacity-10 shadow-sm h-100">
              <Card.Body className="text-center">
                <h3 className="text-danger fw-bold">{stats.pendingCustomers}</h3>
                <p className="mb-0 fw-medium">Pending Payments</p>
              </Card.Body>
            </Card>
          </Col>
        )}

        {stats.todayCollection < stats.todayRecharge * 0.5 && stats.todayRecharge > 0 && (
          <Col lg={3} md={6} sm={12}>
            <Card className="border-dark bg-dark bg-opacity-10 shadow-sm h-100">
              <Card.Body className="text-center">
                <h3 className="text-dark fw-bold">Low</h3>
                <p className="mb-0 fw-medium">Collection Warning</p>
              </Card.Body>
            </Card>
          </Col>
        )}
      </Row>

      {/* 📊 Main Statistics Cards */}
      <Row className="mb-4 g-3">
        <Col lg={3} md={6} sm={12}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <h6 className="text-muted small">Total Customers</h6>
              <h3 className="fw-bold">{stats.totalCustomers}</h3>
              <p className="text-success small mb-0">Active: {stats.activeCustomers}</p>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6} sm={12}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <h6 className="text-muted small">Today's Recharge</h6>
              <h3 className="fw-bold">Rs {stats.todayRecharge.toLocaleString()}</h3>
              <p className="text-primary small mb-0">Collection: Rs {stats.todayCollection.toLocaleString()}</p>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6} sm={12}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <h6 className="text-muted small">Pending Amount</h6>
              <h3 className="fw-bold text-danger">Rs {stats.pendingAmount.toLocaleString()}</h3>
              <p className="text-muted small mb-0">{stats.pendingCustomers} customers</p>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6} sm={12}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <h6 className="text-muted small">Monthly Collection</h6>
              <h3 className="fw-bold">Rs {stats.monthlyCollection.toLocaleString()}</h3>
              <p className="text-muted small mb-0">Yearly: Rs {stats.yearlyCollection.toLocaleString()}</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* 📍 Area-wise Statistics */}
      <Card className="shadow-sm border-0 mb-4">
        <Card.Body>
          <h5 className="fw-bold mb-3">Area-wise Summary</h5>
          <div className="table-responsive">
            <Table hover borderless className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th>Area Name</th>
                  <th>Total Customers</th>
                  <th>Pending</th>
                  <th>Collection</th>
                  <th>Assigned Worker</th>
                </tr>
              </thead>
              <tbody>
                {areaStats.length === 0 ? (
                  <tr><td colSpan="5" className="text-center text-muted">No areas added yet</td></tr>
                ) : (
                  areaStats.map(area => (
                    <tr key={area.id}>
                      <td>{area.name}</td>
                      <td>{area.totalCustomers}</td>
                      <td className="text-danger">{area.pendingCustomers}</td>
                      <td>Rs {area.collection.toLocaleString()}</td>
                      <td className="text-muted">{area.assignedWorker}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Dashboard;