import { useState } from 'react';
import toast from 'react-hot-toast';

export default function ApiKeyManager({ apiKeys, onCreateKey, onRevokeKey }) {
  const [newKeyName, setNewKeyName] = useState('');
  const [showNewKey, setShowNewKey] = useState(null);

  const handleCreate = async () => {
    if (!newKeyName.trim()) {
      toast.error('Please enter a key name');
      return;
    }
    try {
      const newKey = await onCreateKey(newKeyName);
      setShowNewKey(newKey);
      setNewKeyName('');
      toast.success('API key created!');
    } catch (error) {
      toast.error('Failed to create API key');
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  return (
    <div>
      {showNewKey && (
        <div className="card mb-6 bg-yellow-50 border-yellow-200">
          <h3 className="text-lg font-semibold text-yellow-800 mb-2">⚠️ New API Key Created</h3>
          <p