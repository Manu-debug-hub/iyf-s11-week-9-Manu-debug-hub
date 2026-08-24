import React from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import useToggle from '../hooks/useToggle'
import useForm from '../hooks/useForm'
import Modal from '../components/shared/Modal/Modal'
import Input from '../components/shared/Input/Input'
import Button from '../components/shared/Button/Button'

function Settings() {
  const [theme, setTheme] = useLocalStorage('demo:theme', 'light')
  const [fontSize, setFontSize] = useLocalStorage('demo:fontSize', '16')

  return (
    <div className="p-4 border rounded space-y-2">
      <div>
        <label className="block">Theme</label>
        <select value={theme} onChange={e => setTheme(e.target.value)} className="mt-1 border rounded px-2 py-1">
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>
      <div>
        <label className="block">Font size</label>
        <input value={fontSize} onChange={e => setFontSize(e.target.value)} className="mt-1 border rounded px-2 py-1" />
      </div>
      <div className="text-sm text-gray-600">Theme: {theme}, Font: {fontSize}px</div>
    </div>
  )
}

function ModalDemo() {
  const [open, controls] = useToggle(false)
  return (
    <div>
      <Button onClick={controls.setTrue}>Open Modal</Button>
      <Modal isOpen={open} onClose={controls.setFalse} title="Demo Modal">
        <p>This is a modal content area.</p>
        <div className="mt-4">
          <Button onClick={controls.setFalse}>Close</Button>
        </div>
      </Modal>
    </div>
  )
}

function FormDemo() {
  const validate = vals => {
    const errs = {}
    if (!vals.email) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email)) errs.email = 'Invalid email'
    return errs
  }

  const { values, errors, touched, handleChange, handleBlur, reset } = useForm({ email: '', name: '' }, validate)

  function onSubmit(e) {
    e.preventDefault()
    console.log('Submitted', values)
    reset()
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <Input label="Email" name="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={touched.email && errors.email} required />
      <Input label="Name" name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} />
      <div>
        <Button type="submit">Submit</Button>
      </div>
    </form>
  )
}

export default function HooksDemo() {
  return (
    <div className="space-y-6">
      <section>
        <h3 className="font-semibold mb-2">Settings (useLocalStorage)</h3>
        <Settings />
      </section>

      <section>
        <h3 className="font-semibold mb-2">Modal demo (useToggle)</h3>
        <ModalDemo />
      </section>

      <section>
        <h3 className="font-semibold mb-2">Form demo (useForm)</h3>
        <FormDemo />
      </section>
    </div>
  )
}
