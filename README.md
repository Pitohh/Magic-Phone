# 🎯 Magic Interphone - MVP Fonctionnel

**Fusion réussie de :**
- L'Interphone Magique (Business Case solide)
- Magic Phone VIP (Design haut de gamme)

**Stack :** React + TypeScript + Supabase + PWA  
**Timeline :** 30 jours → MVP Live  
**Approche :** Pragmatique → Luxe progressif

---

## 🚀 DÉMARRAGE IMMÉDIAT

```bash
npm install
npm run dev
```

Ouvre http://localhost:5173

**Mode par défaut :** Mock (pas besoin de Supabase)

---

## 📅 ROADMAP 30 JOURS

### ✅ SEMAINE 1 (J1-J7) : CORE FONCTIONNEL - FAIT !

- [x] Dashboard enfant (bulles contacts)
- [x] Hook caméra (enregistrement 30s)
- [x] Page Recorder (caméra + timer)
- [x] Preview vidéo (loop + delete/send)
- [x] Success screen
- [x] Upload Supabase (service prêt)
- [x] Store Zustand (state management)

**Status :** 🎉 **Boucle enfant complète FONCTIONNELLE !**

### 🔨 SEMAINE 2 (J8-J14) : INTERFACE PARENT

**À coder :**
- [ ] Page ParentInbox (liste messages)
- [ ] Player vidéo plein écran
- [ ] Marquage "vu" auto
- [ ] Badge "nouveau message"
- [ ] Gestion contacts (ajout/suppression)

### 💎 SEMAINE 3 (J15-J21) : POLISH & ROBUSTESSE

**À ajouter :**
- [ ] Compression vidéo (réduire taille)
- [ ] Queue upload offline
- [ ] Animations légères (transitions)
- [ ] Design system cohérent
- [ ] Error handling complet

### 🚢 SEMAINE 4 (J22-J30) : DÉPLOIEMENT

**À finaliser :**
- [ ] PWA manifest + icons
- [ ] Service Worker
- [ ] Déploiement Netlify
- [ ] Config Supabase prod
- [ ] Tests cross-device
- [ ] Documentation utilisateur

---

## 🎨 DESIGN SYSTEM

### Palette VIP
```css
Background: #0F172A (Midnight Blue)
Surface:    #1E293B (Slate 800)
Primary:    #F59E0B (Gold)
Danger:     #EF4444 (Red)
Text:       #F8FAFC (Off-White)
```

### Typographie
- Font: Inter
- Titres: Bold 900
- Corps: Regular 400

---

## 🔧 CONFIGURATION SUPABASE

### 1. Créer projet Supabase

https://supabase.com → New Project

### 2. Créer tables

```sql
-- Reprendre le schema.sql de l'Interphone Magique
-- Tables: children, contacts, messages, daily_quotas
```

### 3. Configurer Storage

```sql
-- Bucket "videos" avec policies
CREATE POLICY "Users can upload videos"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'videos');
```

### 4. Mettre à jour .env

```env
VITE_USE_MOCK=false
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxx
```

---

## 📂 STRUCTURE

```
src/
├── components/      # Composants réutilisables (à venir)
├── hooks/           # useCamera (fait)
├── pages/
│   ├── kid/         # Dashboard, Recorder, Success (fait)
│   └── parent/      # Inbox (à faire)
├── services/        # Mock + Supabase (fait)
├── store/           # Zustand (fait)
└── types/           # TypeScript (fait)
```

---

## 🎯 PROCHAINES ÉTAPES (TOI)

### URGENT - Jour 8-10

**Créer `src/pages/parent/Inbox.tsx` :**

```typescript
// Affiche la liste des messages reçus
// Utilise useAppStore.messages
// Card par message avec thumbnail
// Badge "nouveau" si non vu
// Click → Player plein écran
```

**Fonctionnalités :**
1. Fetch messages au mount
2. Afficher par ordre chronologique inverse
3. Badge orange si `status !== 'viewed'`
4. Click sur card → Lecture + auto mark as viewed

---

## 💡 NOTES IMPORTANTES

### Pourquoi cette approche ?

**✅ PRAGMATIQUE D'ABORD**
- Code fonctionnel rapide
- Pas d'over-engineering
- MVP testable vite

**💎 LUXE ENSUITE**
- Animations Framer Motion (Semaine 3)
- Glow effects (Semaine 3)
- Micro-interactions (Semaine 3)

### Stack Choices

**PostgreSQL + Supabase** (pas Firebase)
- ✅ Backend déjà codé réutilisable
- ✅ Schéma SQL existant
- ✅ Pas de vendor lock-in
- ✅ Open source

**Mock Service inclus**
- ✅ Dev sans internet
- ✅ Tests rapides
- ✅ Démos offline

---

## 🐛 TROUBLESHOOTING

**Caméra bloquée ?**
- HTTPS requis (vite dev = OK)
- Autoriser permissions navigateur

**Upload échoue ?**
- Vérifier VITE_USE_MOCK=true en dev
- Ou configurer Supabase

**TypeScript errors ?**
- npm install
- Vérifier paths alias @ configuré

---

## 📞 AIDE

Code par : Olivier (OKANI / 7G Digital)  
Date : 01/01/2026  
Timeline : 30 jours  
Status Semaine 1 : ✅ COMPLET  

**Prochaine mission : Interface Parent (Semaine 2)**

🔥 **Let's build !**
