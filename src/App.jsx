import { useState } from "react";

const services = [
  { name: "Baño y corte de pelo", price: 25000 },
  { name: "Corte de uñas", price: 30000 },
  { name: "Limpieza oído y ojos", price: 35000 },
  { name: "Corte higiénico", price: 15000 },
];

export default function App() {
  const [selected, setSelected] = useState([]);
  const [discount, setDiscount] = useState(0);
  const [client, setClient] = useState("");
  const [phone, setPhone] = useState("");

  const addService = (service) => {
    const exists = selected.find((s) => s.name === service.name);

    if (exists) {
      setSelected(
        selected.map((s) =>
          s.name === service.name
            ? { ...s, qty: s.qty + 1 }
            : s
        )
      );
    } else {
      setSelected([...selected, { ...service, qty: 1 }]);
    }
  };

  const removeService = (name) => {
    setSelected(selected.filter((s) => s.name !== name));
  };

  const updateQty = (name, qty) => {
    setSelected(
      selected.map((s) =>
        s.name === name ? { ...s, qty: Number(qty) } : s
      )
    );
  };

  const total = selected.reduce(
    (sum, s) => sum + s.price * s.qty,
    0
  );

  const totalWithDiscount = total - (total * discount) / 100;

  const sendWhatsApp = () => {
    const servicesText = selected
      .map(
        (s) =>
          `• ${s.name} x${s.qty} - $${s.price * s.qty}`
      )
      .join("%0A");

    const message = `
🐶 Peluquería Canina
Cliente: ${client}

Servicios:
${servicesText}

Subtotal: $${total}
Descuento: ${discount}%
Total: $${totalWithDiscount}
    `;

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div style={styles.container}>
      <img
        src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
        alt="perrito"
        style={styles.image}
      />

      <h1 style={styles.title}>Peluquería Canina</h1>

      {/* SERVICIOS */}
      <div style={styles.card}>
        {services.map((s, i) => (
          <div key={i} style={styles.serviceRow}>
            <span style={styles.serviceName}>{s.name}</span>
            <span style={styles.price}>${s.price}</span>
            <button
              style={styles.addBtn}
              onClick={() => addService(s)}
            >
              +
            </button>
          </div>
        ))}
      </div>

      {/* SERVICIOS SELECCIONADOS */}
      <div style={styles.card}>
        <h3>Servicios seleccionados</h3>

        {selected.map((s, i) => (
          <div key={i} style={styles.selectedRow}>
            <span style={{ flex: 1 }}>{s.name}</span>

            <div style={styles.selectedActions}>
              <input
                type="number"
                min="1"
                value={s.qty}
                onChange={(e) =>
                  updateQty(s.name, e.target.value)
                }
                style={styles.qtyInput}
              />

              <span style={styles.selectedPrice}>
                ${s.price * s.qty}
              </span>

              <button
                style={styles.removeBtn}
                onClick={() => removeService(s.name)}
              >
                ✕
              </button>
            </div>
          </div>
        ))}

        <p>Total: ${total}</p>

        <input
          type="number"
          placeholder="Descuento %"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
          style={styles.input}
        />

        <p>Total con descuento: ${totalWithDiscount}</p>
      </div>

      {/* FORMULARIO */}
      <div style={styles.card}>
        <input
          placeholder="Nombre del cliente"
          value={client}
          onChange={(e) => setClient(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="WhatsApp (ej: 573001234567)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={styles.input}
        />
      </div>

      {/* BOTONES */}
      <button
        style={styles.whatsappBtn}
        onClick={sendWhatsApp}
      >
        Enviar cotización por WhatsApp
      </button>

      <button style={styles.agendarBtn}>
        📅 Agendar turno
      </button>
    </div>
  );
}

const styles = {
  container: {
    background: "#4dbbbe",
    minHeight: "100vh",
    padding: 20,
    color: "white",
    fontFamily: "Arial",
    maxWidth: 420,
    margin: "auto",
  },
  image: {
    width: 100,
    display: "block",
    margin: "auto",
  },
  title: {
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    background: "rgba(255,255,255,0.15)",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  serviceRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  serviceName: {
    flex: 1,
  },
  price: {
    width: 70,
    textAlign: "right",
  },

  selectedRow: {
    display: "flex",
    alignItems: "center",
    marginBottom: 8,
  },

  selectedActions: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 6,
  },

  selectedPrice: {
    width: 80,
    textAlign: "right",
  },

  addBtn: {
    background: "white",
    color: "#4dbbbe",
    border: "none",
    borderRadius: 5,
    padding: "4px 10px",
    fontWeight: "bold",
  },

  removeBtn: {
    background: "#e53935",
    color: "white",
    border: "none",
    borderRadius: 5,
    padding: "4px 8px",
  },

  qtyInput: {
    width: 45,
    padding: 4,
    borderRadius: 4,
    border: "none",
    background: "white",
    color: "black",
    textAlign: "center",
  },

  input: {
    width: "100%",
    padding: 8,
    marginTop: 8,
    borderRadius: 5,
    border: "none",
    background: "white",
    color: "black",
  },

  whatsappBtn: {
    background: "#25D366",
    color: "white",
    width: "100%",
    padding: 12,
    border: "none",
    borderRadius: 8,
    fontSize: 16,
    fontWeight: "bold",
  },

  agendarBtn: {
    background: "white",
    color: "#4dbbbe",
    width: "100%",
    padding: 12,
    border: "none",
    borderRadius: 8,
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
  },
};
