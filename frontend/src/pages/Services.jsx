function Services() {
  return (
    <section style={styles.section}>
      <h2>Our Services</h2>
      <ul>
        <li>Emergency Care</li>
        <li>Outpatient Services</li>
        <li>Laboratory & Diagnosis</li>
        <li>Pharmacy</li>
      </ul>
    </section>
  );
}

const styles = {
  section: {
    padding: "40px",
    background: "#4492dfff"
  }
};

export default Services;
