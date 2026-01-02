import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { X, Plus, Trash2, Edit2, Save, User } from 'lucide-react';
import type { Contact } from '@/types';

export default function ParentSettings() {
  const navigate = useNavigate();
  const { contacts, addContact, removeContact } = useAppStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    photoUrl: '',
    color: '#3B82F6'
  });

  const colors = [
    '#3B82F6', // Blue
    '#EC4899', // Pink
    '#10B981', // Emerald
    '#F59E0B', // Amber
    '#8B5CF6', // Violet
    '#EF4444', // Red
  ];

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      alert('Le nom est requis');
      return;
    }

    if (editingContact) {
      // Pour l'instant on ne peut que supprimer/ajouter
      // TODO: Implémenter updateContact dans le store
      console.log('Update contact:', editingContact.id, formData);
    } else {
      addContact({
        name: formData.name,
        photoUrl: formData.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=${formData.color.replace('#', '')}&color=fff`,
        color: formData.color,
        role: 'admin'
      });
    }

    resetForm();
    setShowAddModal(false);
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
    setFormData({
      name: contact.name,
      photoUrl: contact.photoUrl,
      color: contact.color
    });
    setShowAddModal(true);
  };

  const resetForm = () => {
    setFormData({ name: '', photoUrl: '', color: '#3B82F6' });
    setEditingContact(null);
  };

  const handleDelete = (contactId: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce contact ?')) {
      removeContact(contactId);
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-5xl font-bold text-primary">Paramètres</h1>
          <p className="text-text text-lg mt-2">Gérez vos contacts</p>
        </div>
        
        <button
          onClick={() => navigate('/parent')}
          className="w-12 h-12 bg-surface rounded-full flex items-center justify-center hover:bg-primary transition-colors"
        >
          <X className="text-text" size={24} />
        </button>
      </header>

      {/* Contacts Section */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-surface rounded-xl p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl text-text font-bold">Contacts autorisés</h2>
            <button
              onClick={() => {
                resetForm();
                setShowAddModal(true);
              }}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-background rounded-lg font-bold hover:scale-105 transition-transform"
            >
              <Plus size={20} />
              Ajouter un contact
            </button>
          </div>

          {contacts.length === 0 ? (
            <div className="text-center py-12">
              <User className="w-16 h-16 text-muted mx-auto mb-4" />
              <p className="text-text text-2xl">Aucun contact</p>
              <p className="text-muted mt-2">Ajoutez des contacts pour recevoir des messages</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {contacts.map((contact) => (
                <div
                  key={contact.id}
                  className="bg-background rounded-lg p-6 hover:scale-105 transition-transform duration-300"
                >
                  <div className="flex flex-col items-center text-center">
                    {/* Contact Avatar */}
                    <div className="relative mb-4">
                      <img
                        src={contact.photoUrl}
                        alt={contact.name}
                        className="w-24 h-24 rounded-full object-cover border-4"
                        style={{ borderColor: contact.color }}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(contact.name)}&background=${contact.color.replace('#', '')}&color=fff`;
                        }}
                      />
                      <div
                        className="absolute bottom-0 right-0 w-8 h-8 rounded-full border-2 border-background"
                        style={{ backgroundColor: contact.color }}
                      ></div>
                    </div>

                    {/* Contact Info */}
                    <h3 className="text-text text-xl font-bold mb-1">{contact.name}</h3>
                    <p className="text-muted mb-4 capitalize">{contact.role}</p>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(contact)}
                        className="flex-1 py-2 bg-surface text-text rounded-lg font-bold hover:bg-primary transition-colors flex items-center justify-center gap-2"
                      >
                        <Edit2 size={16} />
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDelete(contact.id)}
                        className="flex-1 py-2 bg-danger/20 text-danger rounded-lg font-bold hover:bg-danger hover:text-background transition-colors flex items-center justify-center gap-2"
                      >
                        <Trash2 size={16} />
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* System Settings */}
        <div className="bg-surface rounded-xl p-6">
          <h2 className="text-3xl text-text font-bold mb-6">Paramètres système</h2>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-background rounded-lg">
              <div>
                <p className="text-text font-bold">Notifications</p>
                <p className="text-muted text-sm">Recevoir des notifications pour nouveaux messages</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-background peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-background after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-text after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-background rounded-lg">
              <div>
                <p className="text-text font-bold">Son</p>
                <p className="text-muted text-sm">Activer les sons de l'application</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-background peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-background after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-text after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-background rounded-lg">
              <div>
                <p className="text-text font-bold">Mode sombre</p>
                <p className="text-muted text-sm">Toujours actif pour les enfants</p>
              </div>
              <span className="text-primary font-bold">Activé</span>
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-xl p-8 max-w-md w-full">
            <h3 className="text-2xl text-text font-bold mb-6">
              {editingContact ? 'Modifier le contact' : 'Nouveau contact'}
            </h3>

            <div className="space-y-4">
              {/* Name Input */}
              <div>
                <label className="block text-text mb-2">Nom</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 rounded-lg bg-background text-text border border-background focus:border-primary outline-none"
                  placeholder="Ex: Papa, Maman, Mamie..."
                  autoFocus
                />
              </div>

              {/* Photo URL Input */}
              <div>
                <label className="block text-text mb-2">URL de la photo (optionnel)</label>
                <input
                  type="url"
                  value={formData.photoUrl}
                  onChange={(e) => setFormData({ ...formData, photoUrl: e.target.value })}
                  className="w-full p-3 rounded-lg bg-background text-text border border-background focus:border-primary outline-none"
                  placeholder="https://exemple.com/photo.jpg"
                />
                <p className="text-muted text-sm mt-1">
                  Laisser vide pour générer automatiquement
                </p>
              </div>

              {/* Color Selection */}
              <div>
                <label className="block text-text mb-2">Couleur</label>
                <div className="flex gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setFormData({ ...formData, color })}
                      className={`w-8 h-8 rounded-full ${formData.color === color ? 'ring-2 ring-text ring-offset-2 ring-offset-surface' : ''}`}
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              {/* Preview */}
              <div className="p-4 bg-background rounded-lg">
                <p className="text-text mb-2">Aperçu</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full border-4"
                    style={{
                      backgroundImage: formData.photoUrl ? `url(${formData.photoUrl})` : 'none',
                      backgroundColor: formData.photoUrl ? 'transparent' : formData.color,
                      borderColor: formData.color
                    }}
                  ></div>
                  <p className="text-text font-bold">{formData.name || 'Nom du contact'}</p>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    resetForm();
                  }}
                  className="flex-1 py-3 bg-background text-text rounded-lg font-bold hover:bg-background/80 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 py-3 bg-primary text-background rounded-lg font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2"
                >
                  {editingContact ? (
                    <>
                      <Save size={20} />
                      Enregistrer
                    </>
                  ) : (
                    <>
                      <Plus size={20} />
                      Ajouter
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}