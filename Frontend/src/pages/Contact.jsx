import { useState } from 'react';
import Button from '../components/UI/button';
import Input from '../components/UI/input';
import Label from '../components/UI/label';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('Please fill in all fields.');
      return;
    }

    setStatus(`Thank you, ${name.trim()}! Your message has been sent.`);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <main className="contact-page">
      <section className="contact-card">
        <h1>Contact Us</h1>
        <p>Send us a message and we will get back to you.</p>
        <form className="register-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <Label htmlFor="contact-name">Name</Label>
            <Input
              id="contact-name"
              name="name"
              placeholder="Enter your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <div className="form-field">
            <Label htmlFor="contact-email">Email</Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className="form-field">
            <Label htmlFor="contact-message">Message</Label>
            <textarea
              id="contact-message"
              name="message"
              className="contact-textarea"
              placeholder="Enter your message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </div>
          <Button type="submit" variant="black" className="submit-button">
            Send Message
          </Button>
        </form>
        {status && (
          <p className="form-message" role="status">
            {status}
          </p>
        )}
      </section>
    </main>
  );
}

export default Contact;
