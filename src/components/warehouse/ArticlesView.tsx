import { useState, useEffect } from 'react'
import { api } from '../../services/api'
import type { Article } from '../../types'
import Icon from '../Icon'

export default function ArticlesView() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    unitsPerPallet: '',
    weightKgPerPallet: '',
    volumeCbmPerPallet: '',
  })
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  useEffect(() => {
    fetchArticles()
  }, [])

  const fetchArticles = async () => {
    try {
      setLoading(true)
      const data = await api.getArticles()
      setArticles(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement')
      setArticles([])
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async () => {
    try {
      setSaving(true)
      setSaveError(null)
      const newArticle = await api.createArticle({
        name: formData.name,
        description: formData.description,
        unitsPerPallet: Number(formData.unitsPerPallet),
        weightKgPerPallet: Number(formData.weightKgPerPallet),
        volumeCbmPerPallet: Number(formData.volumeCbmPerPallet),
      })
      setArticles([newArticle, ...articles])
      setFormData({
        name: '',
        description: '',
        unitsPerPallet: '',
        weightKgPerPallet: '',
        volumeCbmPerPallet: '',
      })
      setShowCreateModal(false)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Erreur lors de la création')
    } finally {
      setSaving(false)
    }
  }

  const handleEditOpen = (article: Article) => {
    setSelectedArticle(article)
    setFormData({
      name: article.name,
      description: article.description,
      unitsPerPallet: String(article.unitsPerPallet),
      weightKgPerPallet: String(article.weightKgPerPallet),
      volumeCbmPerPallet: String(article.volumeCbmPerPallet),
    })
    setShowEditModal(true)
  }

  const handleUpdate = async () => {
    if (!selectedArticle) return
    try {
      setSaving(true)
      setSaveError(null)
      const updated = await api.updateArticle(selectedArticle.id, {
        name: formData.name,
        description: formData.description,
        unitsPerPallet: Number(formData.unitsPerPallet),
        weightKgPerPallet: Number(formData.weightKgPerPallet),
        volumeCbmPerPallet: Number(formData.volumeCbmPerPallet),
      })
      setArticles(articles.map(a => a.id === selectedArticle.id ? updated : a))
      setShowEditModal(false)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Erreur lors de la mise à jour')
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteOpen = (article: Article) => {
    setSelectedArticle(article)
    setShowDeleteModal(true)
  }

  const handleDelete = async () => {
    if (!selectedArticle) return
    try {
      setSaving(true)
      setSaveError(null)
      await api.deleteArticle(selectedArticle.id)
      setArticles(articles.filter(a => a.id !== selectedArticle.id))
      setShowDeleteModal(false)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Erreur lors de la suppression')
    } finally {
      setSaving(false)
    }
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
    })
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
        <h2 className="text-2xl font-bold text-ink-900 mb-1">Catalogue articles</h2>
        <p className="text-sm text-ink-500">Gérez le catalogue des articles disponibles</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="mb-6">
        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-soft"
        >
          <Icon name="add-circle" />
          Ajouter un article
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-2xl border border-ink-100">
          <thead>
            <tr className="border-b border-ink-100">
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Nom</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Description</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Units/Palette</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Poids (kg)</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Volume (m³)</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Créé le</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-ink-500">
                  Aucun article
                </td>
              </tr>
            ) : (
              articles.map(article => (
                <tr key={article.id} className="border-b border-ink-100 hover:bg-ink-50 transition">
                  <td className="px-6 py-4 font-semibold text-ink-900">{article.name}</td>
                  <td className="px-6 py-4 text-sm text-ink-700 max-w-xs truncate">{article.description}</td>
                  <td className="px-6 py-4 text-sm text-ink-700">{article.unitsPerPallet}</td>
                  <td className="px-6 py-4 text-sm text-ink-700">{article.weightKgPerPallet}</td>
                  <td className="px-6 py-4 text-sm text-ink-700">{article.volumeCbmPerPallet}</td>
                  <td className="px-6 py-4 text-sm text-ink-700">{formatDate(article.createdAt)}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditOpen(article)}
                        className="text-xs font-semibold px-3 py-1.5 text-ink-600 hover:text-ink-900 hover:bg-ink-50 rounded-lg transition"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDeleteOpen(article)}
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
            <h3 className="text-lg font-bold text-ink-900 mb-4">Ajouter un article</h3>
            {saveError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {saveError}
              </div>
            )}
            <div className="space-y-4">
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
                <label className="block text-sm font-semibold text-ink-700 mb-1">Description</label>
                <textarea
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  rows={3}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Units par palette</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.unitsPerPallet}
                  onChange={e => setFormData({ ...formData, unitsPerPallet: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Poids par palette (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.weightKgPerPallet}
                  onChange={e => setFormData({ ...formData, weightKgPerPallet: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Volume par palette (m³)</label>
                <input
                  type="number"
                  step="0.1"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.volumeCbmPerPallet}
                  onChange={e => setFormData({ ...formData, volumeCbmPerPallet: e.target.value })}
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
      {showEditModal && selectedArticle && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-ink-900 mb-4">Modifier l'article</h3>
            {saveError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {saveError}
              </div>
            )}
            <div className="space-y-4">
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
                <label className="block text-sm font-semibold text-ink-700 mb-1">Description</label>
                <textarea
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  rows={3}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Units par palette</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.unitsPerPallet}
                  onChange={e => setFormData({ ...formData, unitsPerPallet: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Poids par palette (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.weightKgPerPallet}
                  onChange={e => setFormData({ ...formData, weightKgPerPallet: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Volume par palette (m³)</label>
                <input
                  type="number"
                  step="0.1"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.volumeCbmPerPallet}
                  onChange={e => setFormData({ ...formData, volumeCbmPerPallet: e.target.value })}
                />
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
      {showDeleteModal && selectedArticle && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6">
            <div className="flex gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <Icon name="trash" className="text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink-900">Supprimer cet article ?</h3>
                <p className="text-sm text-ink-600 mt-1">
                  Cette action est irréversible. L'article {selectedArticle.name} sera supprimé.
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
