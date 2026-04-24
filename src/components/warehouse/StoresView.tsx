import { useState, useEffect } from 'react'
import { api } from '../../services/api'
import type { User } from '../../types'
import Icon from '../Icon'

export default function StoresView() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    role: 'store' as const,
    password: '',
  })
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const data = await api.getUsers()
      setUsers(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement')
      setUsers([])
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async () => {
    try {
      setSaving(true)
      setSaveError(null)
      const newUser = await api.createUser({
        email: formData.email,
        name: formData.name || undefined,
        role: formData.role,
        password: formData.password,
      })
      setUsers([newUser, ...users])
      setFormData({
        email: '',
        name: '',
        role: 'store',
        password: '',
      })
      setShowCreateModal(false)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Erreur lors de la création')
    } finally {
      setSaving(false)
    }
  }

  const handleEditOpen = (user: User) => {
    setSelectedUser(user)
    setFormData({
      email: user.email,
      name: user.name || '',
      role: user.role,
      password: '',
    })
    setShowEditModal(true)
  }

  const handleUpdate = async () => {
    if (!selectedUser) return
    try {
      setSaving(true)
      setSaveError(null)
      const updated = await api.updateUser(selectedUser.id, {
        email: formData.email,
        name: formData.name,
        role: formData.role,
      })
      setUsers(users.map(u => u.id === selectedUser.id ? updated : u))
      setShowEditModal(false)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Erreur lors de la mise à jour')
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteOpen = (user: User) => {
    setSelectedUser(user)
    setShowDeleteModal(true)
  }

  const handleDelete = async () => {
    if (!selectedUser) return
    try {
      setSaving(true)
      setSaveError(null)
      await api.deleteUser(selectedUser.id)
      setUsers(users.filter(u => u.id !== selectedUser.id))
      setShowDeleteModal(false)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Erreur lors de la suppression')
    } finally {
      setSaving(false)
    }
  }

  const getRoleColor = (role: string) => {
    return role === 'store' ? 'chip-blue' : 'chip-slate'
  }

  const getRoleLabel = (role: string) => {
    return role === 'store' ? 'Magasin' : 'Entrepôt'
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR')
  }

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center text-ink-500">Chargement...</div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-ink-900 mb-1">Magasins desservis</h2>
        <p className="text-sm text-ink-500">Gérez les utilisateurs des magasins et entrepôts</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="mb-6">
        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-brand text-white rounded-lg font-semibold hover:bg-brand/90 transition"
        >
          <Icon icon="add-circle" />
          Ajouter un utilisateur
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-2xl border border-ink-100">
          <thead>
            <tr className="border-b border-ink-100">
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Nom</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Email</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Rôle</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Créé le</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-ink-500">
                  Aucun utilisateur
                </td>
              </tr>
            ) : (
              users.map(user => (
                <tr key={user.id} className="border-b border-ink-100 hover:bg-ink-50 transition">
                  <td className="px-6 py-4 font-semibold text-ink-900">{user.name || '–'}</td>
                  <td className="px-6 py-4 text-ink-700">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`chip ${getRoleColor(user.role)} text-xs`}>
                      {getRoleLabel(user.role)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-ink-700 text-sm">{formatDate(user.createdAt)}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditOpen(user)}
                        className="text-xs font-semibold px-3 py-1.5 text-ink-600 hover:text-ink-900 hover:bg-ink-50 rounded-lg transition"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDeleteOpen(user)}
                        className="text-xs font-semibold px-3 py-1.5 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-lg transition"
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-ink-900 mb-4">Ajouter un utilisateur</h3>
            {saveError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {saveError}
              </div>
            )}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Email</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Nom</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Rôle</label>
                <select
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.role}
                  onChange={e => setFormData({ ...formData, role: e.target.value as 'store' | 'warehouse' })}
                >
                  <option value="store">Magasin</option>
                  <option value="warehouse">Entrepôt</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Mot de passe</label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-2 border border-ink-200 rounded-lg text-ink-700 font-semibold hover:bg-ink-50 transition"
              >
                Annuler
              </button>
              <button
                onClick={handleCreate}
                disabled={saving}
                className="flex-1 px-4 py-2 bg-brand text-white rounded-lg font-semibold hover:bg-brand/90 transition disabled:opacity-50"
              >
                {saving ? 'Création...' : 'Créer'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-ink-900 mb-4">Modifier l'utilisateur</h3>
            {saveError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {saveError}
              </div>
            )}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Email</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Nom</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Rôle</label>
                <select
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.role}
                  onChange={e => setFormData({ ...formData, role: e.target.value as 'store' | 'warehouse' })}
                >
                  <option value="store">Magasin</option>
                  <option value="warehouse">Entrepôt</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 px-4 py-2 border border-ink-200 rounded-lg text-ink-700 font-semibold hover:bg-ink-50 transition"
              >
                Annuler
              </button>
              <button
                onClick={handleUpdate}
                disabled={saving}
                className="flex-1 px-4 py-2 bg-brand text-white rounded-lg font-semibold hover:bg-brand/90 transition disabled:opacity-50"
              >
                {saving ? 'Mise à jour...' : 'Sauvegarder'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6">
            <div className="flex gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <Icon icon="trash" className="text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink-900">Supprimer cet utilisateur ?</h3>
                <p className="text-sm text-ink-600 mt-1">
                  Cette action est irréversible. L'utilisateur {selectedUser.email} sera supprimé.
                </p>
              </div>
            </div>
            {saveError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {saveError}
              </div>
            )}
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 border border-ink-200 rounded-lg text-ink-700 font-semibold hover:bg-ink-50 transition"
              >
                Non, garder
              </button>
              <button
                onClick={handleDelete}
                disabled={saving}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition disabled:opacity-50"
              >
                {saving ? 'Suppression...' : 'Supprimer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
