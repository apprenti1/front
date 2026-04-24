import { useState, useEffect } from 'react'
import { api } from '../../services/api'
import type { Truck } from '../../types'
import Icon from '../Icon'

export default function TrucksView() {
  const [trucks, setTrucks] = useState<Truck[]>([])
  const [warehouses, setWarehouses] = useState<{ id: string; name: string }[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedTruck, setSelectedTruck] = useState<Truck | null>(null)
  const [formData, setFormData] = useState<{
    plateNumber: string
    size: 'SMALL' | 'MEDIUM' | 'LARGE'
    status: string
    maxWeightKg: string
    maxVolumeCbm: string
    allowedZones: string[]
    warehouseId: string
  }>({
    plateNumber: '',
    size: 'MEDIUM',
    status: 'AVAILABLE',
    maxWeightKg: '',
    maxVolumeCbm: '',
    allowedZones: [],
    warehouseId: '',
  })
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  useEffect(() => {
    fetchTrucks()
    fetchWarehouses()
  }, [])

  const fetchTrucks = async () => {
    try {
      setLoading(true)
      const data = await api.getTrucks()
      setTrucks(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement')
      setTrucks([])
    } finally {
      setLoading(false)
    }
  }

  const fetchWarehouses = async () => {
    try {
      const data = await api.getWarehouses()
      setWarehouses(data)
    } catch {
      // non-blocking
    }
  }

  const handleCreate = async () => {
    try {
      setSaving(true)
      setSaveError(null)
      const newTruck = await api.createTruck({
        plateNumber: formData.plateNumber,
        size: formData.size,
        status: formData.status,
        maxWeightKg: formData.maxWeightKg,
        maxVolumeCbm: formData.maxVolumeCbm,
        allowedZones: formData.allowedZones,
        warehouseId: formData.warehouseId,
      })
      setTrucks([newTruck, ...trucks])
      setFormData({
        plateNumber: '',
        size: 'MEDIUM',
        status: 'AVAILABLE',
        maxWeightKg: '',
        maxVolumeCbm: '',
        allowedZones: [],
        warehouseId: '',
      })
      setShowCreateModal(false)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Erreur lors de la création')
    } finally {
      setSaving(false)
    }
  }

  const handleEditOpen = (truck: Truck) => {
    setSelectedTruck(truck)
    setFormData({
      plateNumber: truck.plateNumber,
      size: truck.size,
      status: truck.status,
      maxWeightKg: truck.maxWeightKg,
      maxVolumeCbm: truck.maxVolumeCbm,
      allowedZones: truck.allowedZones,
      warehouseId: truck.warehouseId,
    })
    setShowEditModal(true)
  }

  const handleUpdate = async () => {
    if (!selectedTruck) return
    try {
      setSaving(true)
      setSaveError(null)
      const updated = await api.updateTruck(selectedTruck.id, {
        plateNumber: formData.plateNumber,
        size: formData.size,
        status: formData.status,
        maxWeightKg: formData.maxWeightKg,
        maxVolumeCbm: formData.maxVolumeCbm,
        allowedZones: formData.allowedZones,
        warehouseId: formData.warehouseId,
      })
      setTrucks(trucks.map(t => t.id === selectedTruck.id ? updated : t))
      setShowEditModal(false)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Erreur lors de la mise à jour')
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteOpen = (truck: Truck) => {
    setSelectedTruck(truck)
    setShowDeleteModal(true)
  }

  const handleDelete = async () => {
    if (!selectedTruck) return
    try {
      setSaving(true)
      setSaveError(null)
      await api.deleteTruck(selectedTruck.id)
      setTrucks(trucks.filter(t => t.id !== selectedTruck.id))
      setShowDeleteModal(false)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Erreur lors de la suppression')
    } finally {
      setSaving(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'AVAILABLE':
        return 'chip-green'
      case 'IN_USE':
        return 'chip-flame'
      case 'MAINTENANCE':
        return 'chip-amber'
      default:
        return 'chip-slate'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'AVAILABLE':
        return 'Disponible'
      case 'IN_USE':
        return 'En route'
      case 'MAINTENANCE':
        return 'Maintenance'
      default:
        return status
    }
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
        <h2 className="text-2xl font-bold text-ink-900 mb-1">Camions</h2>
        <p className="text-sm text-ink-500">Gérez votre flotte de camions</p>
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
          Ajouter un camion
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-2xl border border-ink-100">
          <thead>
            <tr className="border-b border-ink-100">
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Immatriculation</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Taille</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Poids max</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Volume max</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Statut</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {trucks.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-ink-500">
                  Aucun camion
                </td>
              </tr>
            ) : (
              trucks.map(truck => (
                <tr key={truck.id} className="border-b border-ink-100 hover:bg-ink-50 transition">
                  <td className="px-6 py-4 font-semibold text-ink-900">{truck.plateNumber}</td>
                  <td className="px-6 py-4 text-ink-700 text-sm">{truck.size === 'SMALL' ? 'Petit' : truck.size === 'MEDIUM' ? 'Moyen' : 'Grand'}</td>
                  <td className="px-6 py-4 text-ink-700">{truck.maxWeightKg} kg</td>
                  <td className="px-6 py-4 text-ink-700">{truck.maxVolumeCbm} m³</td>
                  <td className="px-6 py-4">
                    <span className={`chip ${getStatusColor(truck.status)} text-xs`}>
                      {getStatusLabel(truck.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditOpen(truck)}
                        className="text-xs font-semibold px-3 py-1.5 text-ink-600 hover:text-ink-900 hover:bg-ink-50 rounded-lg transition"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDeleteOpen(truck)}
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
            <h3 className="text-lg font-bold text-ink-900 mb-4">Ajouter un camion</h3>
            {saveError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {saveError}
              </div>
            )}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Immatriculation</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.plateNumber}
                  onChange={e => setFormData({ ...formData, plateNumber: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Taille</label>
                <select
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.size}
                  onChange={e => setFormData({ ...formData, size: e.target.value as 'SMALL' | 'MEDIUM' | 'LARGE' })}
                >
                  <option value="SMALL">Petit</option>
                  <option value="MEDIUM">Moyen</option>
                  <option value="LARGE">Grand</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Poids max (kg)</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.maxWeightKg}
                  onChange={e => setFormData({ ...formData, maxWeightKg: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Volume max (m³)</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.maxVolumeCbm}
                  onChange={e => setFormData({ ...formData, maxVolumeCbm: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Entrepôt</label>
                <select
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.warehouseId}
                  onChange={e => setFormData({ ...formData, warehouseId: e.target.value })}
                >
                  <option value="">Sélectionner un entrepôt</option>
                  {warehouses.map(w => (
                    <option key={w.id} value={w.id}>{w.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-2">Zones autorisées</label>
                <div className="space-y-2">
                  {['URBAN', 'INDUSTRIAL', 'RURAL'].map(zone => (
                    <label key={zone} className="flex items-center gap-2 text-sm text-ink-700 cursor-pointer">
                      <input
                        type="checkbox"
                        className="rounded border-ink-300 accent-brand"
                        checked={formData.allowedZones.includes(zone)}
                        onChange={e => {
                          const zones = e.target.checked
                            ? [...formData.allowedZones, zone]
                            : formData.allowedZones.filter(z => z !== zone)
                          setFormData({ ...formData, allowedZones: zones })
                        }}
                      />
                      {zone}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Statut</label>
                <select
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="AVAILABLE">Disponible</option>
                  <option value="IN_USE">En route</option>
                  <option value="MAINTENANCE">Maintenance</option>
                </select>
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
      {showEditModal && selectedTruck && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-ink-900 mb-4">Modifier le camion</h3>
            {saveError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {saveError}
              </div>
            )}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Immatriculation</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.plateNumber}
                  onChange={e => setFormData({ ...formData, plateNumber: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Taille</label>
                <select
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.size}
                  onChange={e => setFormData({ ...formData, size: e.target.value as 'SMALL' | 'MEDIUM' | 'LARGE' })}
                >
                  <option value="SMALL">Petit</option>
                  <option value="MEDIUM">Moyen</option>
                  <option value="LARGE">Grand</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Poids max (kg)</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.maxWeightKg}
                  onChange={e => setFormData({ ...formData, maxWeightKg: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Volume max (m³)</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.maxVolumeCbm}
                  onChange={e => setFormData({ ...formData, maxVolumeCbm: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Entrepôt</label>
                <select
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.warehouseId}
                  onChange={e => setFormData({ ...formData, warehouseId: e.target.value })}
                >
                  <option value="">Sélectionner un entrepôt</option>
                  {warehouses.map(w => (
                    <option key={w.id} value={w.id}>{w.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-2">Zones autorisées</label>
                <div className="space-y-2">
                  {['URBAN', 'INDUSTRIAL', 'RURAL'].map(zone => (
                    <label key={zone} className="flex items-center gap-2 text-sm text-ink-700 cursor-pointer">
                      <input
                        type="checkbox"
                        className="rounded border-ink-300 accent-brand"
                        checked={formData.allowedZones.includes(zone)}
                        onChange={e => {
                          const zones = e.target.checked
                            ? [...formData.allowedZones, zone]
                            : formData.allowedZones.filter(z => z !== zone)
                          setFormData({ ...formData, allowedZones: zones })
                        }}
                      />
                      {zone}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-1">Statut</label>
                <select
                  className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
                  value={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="AVAILABLE">Disponible</option>
                  <option value="IN_USE">En route</option>
                  <option value="MAINTENANCE">Maintenance</option>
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
      {showDeleteModal && selectedTruck && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6">
            <div className="flex gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <Icon name="trash" className="text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink-900">Supprimer ce camion ?</h3>
                <p className="text-sm text-ink-600 mt-1">
                  Cette action est irréversible. Le camion {selectedTruck.plateNumber} sera supprimé.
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
