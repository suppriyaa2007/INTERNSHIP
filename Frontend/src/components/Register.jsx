import { useState } from 'react';
import Button from './UI/button';
import Input from './UI/input';
import Label from './UI/label';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000';

export function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    if (!name.trim()) {
      return 'Name is required.';
    }
    if (!email.trim()) {
      return 'Email is required.';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!password) {
      return 'Password is required.';
    }
    if (password.length < 6) {
      return 'Password must be at least 6 characters.';
    }
    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatusMessage('');
    setIsError(false);

    const validationError = validateForm();
    if (validationError) {
      setStatusMessage(validationError);
      setIsError(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatusMessage(data.message || 'Registration failed.');
        setIsError(true);
        return;
      }

      setStatusMessage(data.message || 'User registered successfully.');
      setIsError(false);
      setName('');
      setEmail('');
      setPassword('');
    } catch {
      setStatusMessage('Unable to connect to the server.');
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="register-section">
      <h1 className="register-heading">Register Form</h1>
      <form className="register-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-field">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-field">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <Button
          type="submit"
          variant="black"
          className="submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </Button>
      </form>

      {statusMessage && (
        <p
          className={`form-message ${isError ? 'error' : 'success'}`}
          role="status"
        >
          {statusMessage}
        </p>
      )}
    </section>
  );
}

export default Register;
