import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Users, UserPlus, Share2, Trash2, LogOut, Search, Bell, Pin } from 'lucide-react';

const CollaborationPage = () => {
  const [groups, setGroups] = useState([
    {
      id: 1,
      name: 'My Project Team',
      type: 'custom',
      members: 4,
      online: 2,
      resources: [],
      activities: [
        { id: 1, text: 'John shared a resource', timestamp: '2025-08-20T10:30:00Z' },
        { id: 2, text: 'Alice joined the group', timestamp: '2025-08-20T09:15:00Z' },
      ],
      pinnedAnnouncements: [
        { id: 1, text: 'Team meeting scheduled for Friday', timestamp: '2025-08-19T12:00:00Z' },
      ],
      memberDetails: [
        { id: 1, name: 'John', online: true },
        { id: 2, name: 'Alice', online: true },
        { id: 3, name: 'Bob', online: false },
        { id: 4, name: 'Emma', online: false },
      ],
    },
    {
      id: 2,
      name: 'Frontend Devs',
      type: 'suggested',
      members: 15,
      online: 8,
      resources: [],
      activities: [
        { id: 1, text: 'Sarah shared a design prototype', timestamp: '2025-08-20T11:00:00Z' },
      ],
      pinnedAnnouncements: [],
      memberDetails: Array(15).fill().map((_, i) => ({
        id: i + 1,
        name: `User ${i + 1}`,
        online: i < 8,
      })),
    },
    {
      id: 3,
      name: 'AI Enthusiasts',
      type: 'invited',
      members: 20,
      online: 12,
      resources: [],
      activities: [
        { id: 1, text: 'Aditi joined the group', timestamp: '2025-08-20T08:45:00Z' },
      ],
      pinnedAnnouncements: [
        { id: 1, text: 'AI workshop this weekend', timestamp: '2025-08-18T15:00:00Z' },
      ],
      memberDetails: Array(20).fill().map((_, i) => ({
        id: i + 1,
        name: `User ${i + 1}`,
        online: i < 12,
      })),
    },
    {
      id: 4,
      name: 'React Lovers',
      type: 'joined',
      members: 10,
      online: 5,
      resources: [],
      activities: [
        { id: 1, text: 'Aditi joined React Lovers', timestamp: '2025-08-20T09:00:00Z' },
      ],
      pinnedAnnouncements: [],
      memberDetails: Array(10).fill().map((_, i) => ({
        id: i + 1,
        name: `User ${i + 1}`,
        online: i < 5,
      })),
    },
  ]);

  const [inviteModal, setInviteModal] = useState(null);
  const [createModal, setCreateModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(null);
  const [leaveModal, setLeaveModal] = useState(null);
  const [newGroupName, setNewGroupName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [notificationCount, setNotificationCount] = useState(0);

  const openInviteModal = (group) => setInviteModal(group);
  const closeInviteModal = () => setInviteModal(null);

  const createCustomGroup = () => setCreateModal(true);
  const closeCreateModal = () => setCreateModal(false);

  const handleCreateGroup = () => {
    if (!newGroupName) return;
    const newGroup = {
      id: Date.now(),
      name: newGroupName,
      type: 'custom',
      members: 1,
      online: 1,
      resources: [],
      activities: [{ id: 1, text: 'You created the group', timestamp: new Date().toISOString() }],
      pinnedAnnouncements: [],
      memberDetails: [{ id: 1, name: 'You', online: true }],
    };
    setGroups([newGroup, ...groups]);
    setNewGroupName('');
    closeCreateModal();
    setNotificationCount(notificationCount + 1);
  };

  const joinGroup = (groupId) => {
    setGroups(groups.map(g => g.id === groupId ? {
      ...g,
      type: 'joined',
      members: g.members + 1,
      online: g.online + 1,
      activities: [
        { id: Date.now(), text: 'You joined the group', timestamp: new Date().toISOString() },
        ...g.activities,
      ],
      memberDetails: [...g.memberDetails, { id: Date.now(), name: 'You', online: true }],
    } : g));
    setNotificationCount(notificationCount + 1);
  };

  const handleAcceptInvitation = (groupId) => {
    setGroups(groups.map(g => g.id === groupId ? {
      ...g,
      type: 'joined',
      members: g.members + 1,
      online: g.online + 1,
      activities: [
        { id: Date.now(), text: 'You accepted the invitation', timestamp: new Date().toISOString() },
        ...g.activities,
      ],
      memberDetails: [...g.memberDetails, { id: Date.now(), name: 'You', online: true }],
    } : g));
    setNotificationCount(notificationCount + 1);
  };

  const handleRejectInvitation = (groupId) => {
    setGroups(groups.filter(g => g.id !== groupId));
    setNotificationCount(notificationCount + 1);
  };

  const openDeleteModal = (group) => setDeleteModal(group);
  const closeDeleteModal = () => setDeleteModal(null);

  const handleDeleteGroup = () => {
    setGroups(groups.filter(g => g.id !== deleteModal.id));
    closeDeleteModal();
    setNotificationCount(notificationCount + 1);
  };

  const openLeaveModal = (group) => setLeaveModal(group);
  const closeLeaveModal = () => setLeaveModal(null);

  const handleLeaveGroup = () => {
    setGroups(groups.map(g => g.id === leaveModal.id ? {
      ...g,
      type: 'suggested',
      members: g.members - 1,
      online: g.online - 1,
      activities: [
        { id: Date.now(), text: 'You left the group', timestamp: new Date().toISOString() },
        ...g.activities,
      ],
      memberDetails: g.memberDetails.filter(m => m.name !== 'You'),
    } : g));
    closeLeaveModal();
    setNotificationCount(notificationCount + 1);
  };

  const handlePinAnnouncement = (groupId, announcementText) => {
    setGroups(groups.map(g => g.id === groupId ? {
      ...g,
      pinnedAnnouncements: [
        { id: Date.now(), text: announcementText, timestamp: new Date().toISOString() },
        ...g.pinnedAnnouncements,
      ],
      activities: [
        { id: Date.now(), text: `Pinned announcement: ${announcementText}`, timestamp: new Date().toISOString() },
        ...g.activities,
      ],
    } : g));
    setNotificationCount(notificationCount + 1);
  };

  const filteredGroups = groups.filter(group =>
    group.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderGroupCard = (group, index) => {
    const isJoined = group.type === 'joined' || group.type === 'custom';
    const isInvited = group.type === 'invited';
    const canJoin = group.type === 'suggested';
    const isCustom = group.type === 'custom';
    const canLeave = group.type === 'joined';

    return (
      <motion.div
        key={group.id}
        className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col justify-between overflow-hidden cursor-pointer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1, type: 'spring', stiffness: 100 }}
        whileHover={{
          scale: 1.05,
          y: -5,
          boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
          transition: { duration: 0.3 },
        }}
        onClick={() => setSelectedGroup(group)}
      >
        <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-t-xl" />
        <div className="flex items-center justify-between mb-3 relative z-10">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white truncate">{group.name}</h2>
          <div className="flex items-center gap-2">
            <div className="relative group">
              <Users className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              <div className="absolute hidden group-hover:block bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg shadow-lg p-2 mt-2 z-20">
                <p className="text-sm font-medium text-gray-900 dark:text-white">Online Members:</p>
                {group.memberDetails
                  .filter(m => m.online)
                  .map(m => (
                    <div key={m.id} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                      {m.name}
                    </div>
                  ))}
              </div>
            </div>
            {isCustom && (
              <button
                onClick={(e) => { e.stopPropagation(); openDeleteModal(group); }}
                className="p-1 rounded-full hover:bg-red-100 dark:hover:bg-red-800 transition"
              >
                <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
              </button>
            )}
            {canLeave && (
              <button
                onClick={(e) => { e.stopPropagation(); openLeaveModal(group); }}
                className="p-1 rounded-full hover:bg-orange-100 dark:hover:bg-orange-800 transition"
              >
                <LogOut className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </button>
            )}
          </div>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 relative z-10">
          {group.members} members • {group.online} online
        </p>

        {group.pinnedAnnouncements.length > 0 && (
          <div className="mb-4 p-3 bg-indigo-50 dark:bg-indigo-900 rounded-lg relative z-10">
            <div className="flex items-center gap-2">
              <Pin className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {group.pinnedAnnouncements[0].text}
              </p>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {new Date(group.pinnedAnnouncements[0].timestamp).toLocaleString()}
            </p>
          </div>
        )}

        <div className="flex flex-col gap-2 relative z-10">
          {canJoin && (
            <button
              onClick={(e) => { e.stopPropagation(); joinGroup(group.id); }}
              className="w-full px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg font-medium hover:bg-indigo-50 dark:hover:bg-gray-700 transition flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" /> Join
            </button>
          )}

          {isInvited && (
            <div className="flex gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); handleAcceptInvitation(group.id); }}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition flex items-center justify-center gap-2"
              >
                Accept
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleRejectInvitation(group.id); }}
                className="flex-1 px-4 py-2 border border-gray-400 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition flex items-center justify-center gap-2"
              >
                Reject
              </button>
            </div>
          )}

          {isJoined && (
            <button
              onClick={(e) => { e.stopPropagation(); openInviteModal(group); }}
              className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4" /> Invite
            </button>
          )}
        </div>
      </motion.div>
    );
  };

  const suggestedGroups = filteredGroups.filter(g => g.type === 'suggested');
  const invitedGroups = filteredGroups.filter(g => g.type === 'invited');
  const joinedGroups = filteredGroups.filter(g => g.type === 'joined');
  const customGroups = filteredGroups.filter(g => g.type === 'custom');

  return (
    <div className="min-h-screen p-6 bg-gray-50 dark:bg-gray-900">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Collaboration Hub
        </h1>
        <div className="relative">
          <button
            onClick={() => setSelectedGroup(null)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            <Bell className="w-6 h-6 text-gray-600 dark:text-gray-400" />
            {notificationCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                {notificationCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-8">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            placeholder="Search for groups..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-3 pl-10 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white bg-white dark:bg-gray-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-3 rounded-xl shadow-lg transition-all flex items-center gap-2"
          onClick={createCustomGroup}
        >
          <Plus className="w-5 h-5" />
          <span className="font-semibold hidden sm:inline">Create Group</span>
        </motion.button>
      </div>

      {selectedGroup ? (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">{selectedGroup.name}</h2>
          {selectedGroup.type === 'custom' && (
            <div className="mb-4">
              <input
                type="text"
                placeholder="Pin an announcement..."
                className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition mb-2"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.target.value) {
                    handlePinAnnouncement(selectedGroup.id, e.target.value);
                    e.target.value = '';
                  }
                }}
              />
            </div>
          )}
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Activity Feed</h3>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg">
            {selectedGroup.activities.map(activity => (
              <div key={activity.id} className="border-b border-gray-200 dark:border-gray-700 py-2">
                <p className="text-sm text-gray-600 dark:text-gray-400">{activity.text}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  {new Date(activity.timestamp).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {invitedGroups.length > 0 && (
            <>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Invitations</h2>
              <motion.div
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              >
                {invitedGroups.map((g, i) => renderGroupCard(g, i))}
              </motion.div>
            </>
          )}

          {suggestedGroups.length > 0 && (
            <>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Suggested Groups</h2>
              <motion.div
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              >
                {suggestedGroups.map((g, i) => renderGroupCard(g, i))}
              </motion.div>
            </>
          )}
          
          {joinedGroups.length > 0 && (
            <>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Joined Groups</h2>
              <motion.div
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              >
                {joinedGroups.map((g, i) => renderGroupCard(g, i))}
              </motion.div>
            </>
          )}

          {customGroups.length > 0 && (
            <>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Your Groups</h2>
              <motion.div
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              >
                {customGroups.map((g, i) => renderGroupCard(g, i))}
              </motion.div>
            </>
          )}
        </>
      )}

      {inviteModal && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeInviteModal}
        >
          <motion.div
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-2xl max-w-md w-full"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Invite Members to {inviteModal.name}
            </h2>
            <input
              type="email"
              placeholder="Enter email to invite"
              className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg mb-4 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={closeInviteModal}
                className="px-4 py-2 border border-gray-400 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setNotificationCount(notificationCount + 1);
                  alert(`Invitation sent to ${inviteModal.name}!`);
                  closeInviteModal();
                }}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition"
              >
                Send Invite
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {deleteModal && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeDeleteModal}
        >
          <motion.div
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-2xl max-w-md w-full"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Delete Group "{deleteModal.name}"?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Are you sure you want to delete this group? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-2 border border-gray-400 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteGroup}
                className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {leaveModal && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLeaveModal}
        >
          <motion.div
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-2xl max-w-md w-full"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Leave Group "{leaveModal.name}"?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Are you sure you want to leave this group? You can join again later.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={closeLeaveModal}
                className="px-4 py-2 border border-gray-400 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleLeaveGroup}
                className="px-4 py-2 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition"
              >
                Leave Group
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {createModal && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCreateModal}
        >
          <motion.div
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-2xl max-w-md w-full"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Create New Group</h2>
            <input
              type="text"
              placeholder="Group Name"
              value={newGroupName}
              onChange={(e) => setNewGroupName(e.target.value)}
              className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg mb-4 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={closeCreateModal}
                className="px-4 py-2 border border-gray-400 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateGroup}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition"
              >
                Create
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default CollaborationPage;