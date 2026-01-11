import { useState } from 'react'
import './App.css'

function App() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: ''
    })
    const [errors, setErrors] = useState({})
    const [message, setMessage] = useState({ type: '', text: '' })
    const [isLoading, setIsLoading] = useState(false)

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    // Client-side validation
    const validateForm = () => {
        const newErrors = {}

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required'
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required'
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required'
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }

    // Handle form submit
    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage({ type: '', text: '' })

        if (!validateForm()) {
            return
        }

        setIsLoading(true)

        try {
            const response = await fetch('http://localhost:3001/api/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            })

            const data = await response.json()

            if (response.ok) {
                setMessage({ type: 'success', text: '✓ ' + data.message })
                // Reset form on success
                setFormData({ name: '', phone: '', email: '' })
            } else {
                setMessage({ type: 'error', text: data.error || 'Something went wrong' })
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to connect to server. Please try again.' })
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="app">
            <div className="card">
                <header className="header">
                    <span className="greeting-icon">☀️</span>
                    <h1 className="title">Good Morning</h1>
                    <p className="subtitle">Please fill in your details below</p>
                </header>

                <form className="form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="label" htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            className={`input ${errors.name ? 'error' : ''}`}
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        {errors.name && <span className="error-text">⚠ {errors.name}</span>}
                    </div>

                    <div className="form-group">
                        <label className="label" htmlFor="phone">Phone Number</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            className={`input ${errors.phone ? 'error' : ''}`}
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                        {errors.phone && <span className="error-text">⚠ {errors.phone}</span>}
                    </div>

                    <div className="form-group">
                        <label className="label" htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className={`input ${errors.email ? 'error' : ''}`}
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                        {errors.email && <span className="error-text">⚠ {errors.email}</span>}
                    </div>

                    <button
                        type="submit"
                        className={`submit-btn ${isLoading ? 'loading' : ''}`}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Submitting...' : 'Submit'}
                    </button>

                    {message.text && (
                        <div className={`message ${message.type}`}>
                            {message.text}
                        </div>
                    )}
                </form>
            </div>
        </div>
    )
}

export default App
