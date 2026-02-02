import React from 'react'
import { router, usePage } from '@inertiajs/react'

export default function Index() {
  const { items } = usePage().props

  const deleteItem = (id) => {
    if (confirm('Delete this item?')) {
      router.delete(`/control-panel/${id}`)
    }
  }

  return (
    <div>
      <h1>Control Panel</h1>

      <ul>
        {items.map(item => (
          <li key={item.id}>
            {item.name} ({item.slug})
            <button onClick={() => deleteItem(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
