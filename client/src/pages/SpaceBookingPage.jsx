import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function SpaceBookingPage() {
  const [spaces, setSpaces] = useState([]);
  const [form, setForm] = useState({ spaceId: "", date: "", startTime: "", endTime: "" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API}/spaces`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load available study spaces.");
        return response.json();
      })
      .then(setSpaces)
      .catch((err) => { if (err.name !== "AbortError") setError(err.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (form.startTime >= form.endTime) {
      setError("End time must be later than start time.");
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch(`${API}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ ...form, spaceId: Number(form.spaceId) }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(response.status === 409 ? "That space is already booked for the selected time. Please choose another slot." : (data.message || "Booking could not be completed."));
      setSuccess("Your study space has been booked successfully.");
      setForm({ spaceId: "", date: "", startTime: "", endTime: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="form-page">
      <div className="form-card">
        <Link to="/" className="back-link">← Back to catalog</Link>
        <p className="eyebrow">MAKE SOME SPACE TO FOCUS</p>
        <h1>Reserve a study space</h1>
        <p>Choose a room and a time that works for you.</p>
        {loading ? <p>Loading available spaces…</p> : spaces.length === 0 ? <p className="state-note">No study spaces are available yet. Please check back later.</p> : (
          <form onSubmit={handleSubmit}>
            <label>Study space<select name="spaceId" value={form.spaceId} onChange={handleChange} required><option value="">Select a study space</option>{spaces.map((space) => <option key={space.id} value={space.id}>{space.name} · {space.capacity} seats</option>)}</select></label>
            <label>Date<input type="date" name="date" value={form.date} onChange={handleChange} min={new Date().toISOString().slice(0, 10)} required /></label>
            <div className="time-fields">
              <label>Start time<input type="time" name="startTime" value={form.startTime} onChange={handleChange} required /></label>
              <label>End time<input type="time" name="endTime" value={form.endTime} onChange={handleChange} required /></label>
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            {success && <p className="form-success" role="status">{success}</p>}
            <button className="primary-button" type="submit" disabled={submitting}>{submitting ? "Submitting…" : "Request booking"}</button>
          </form>
        )}
        {error && spaces.length === 0 && <p className="form-error" role="alert">{error}</p>}
      </div>
    </section>
  );
}
