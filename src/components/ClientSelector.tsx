import React, { useState, useRef, useEffect } from 'react';
import { Building2, ChevronDown, Users, Briefcase, Plus, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Client } from '@/lib/types';

export const ClientSelector: React.FC<{
  clients: Client[];
  selectedClient: Client | null;
  onSelect: (client: Client) => void;
  onAddClient: (name: string, workspace: string) => void;
  onDeleteClient?: (clientId: number) => void;
}> = ({ clients, selectedClient, onSelect, onAddClient, onDeleteClient }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [newWorkspace, setNewWorkspace] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setIsAdding(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAddClient = () => {
    if (newClientName.trim()) {
      onAddClient(newClientName.trim(), newWorkspace.trim() || 'General');
      setNewClientName('');
      setNewWorkspace('');
      setIsAdding(false);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
      >
        <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
        <div className="text-left">
          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">Active Client</p>
          <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
            {selectedClient ? selectedClient.name : 'No Client Selected'}
          </p>
        </div>
        <ChevronDown className={cn('w-4 h-4 text-slate-400 transition-transform', isOpen && 'rotate-180')} />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl shadow-black/10 dark:shadow-black/50 z-[9999] overflow-hidden">
          <div className="p-2 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
            <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-2 py-1">Workspaces</p>
          </div>
          
          <div className="max-h-64 overflow-y-auto">
            {clients.length === 0 ? (
              <div className="px-4 py-6 text-center">
                <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 inline-block mb-2">
                  <Users className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">No clients yet</p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">Add your first client below</p>
              </div>
            ) : (
              clients.map((client) => (
                <div
                  key={client.id}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group',
                    selectedClient?.id === client.id && 'bg-indigo-50 dark:bg-indigo-950/30'
                  )}
                >
                  <button
                    onClick={() => { onSelect(client); setIsOpen(false); }}
                    className="flex items-center gap-3 flex-1 text-left"
                  >
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800">
                      <Briefcase className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{client.name}</p>
                      <p className="text-[10px] text-slate-500">{client.workspace}</p>
                    </div>
                  </button>
                  {onDeleteClient && (
                    <button
                      onClick={() => onDeleteClient(client.id)}
                      className="opacity-0 group-hover:opacity-100 text-rose-500 hover:text-rose-700 transition-opacity p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>

          {isAdding ? (
            <div className="p-3 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <div className="space-y-2">
                <Input
                  autoFocus
                  placeholder="Client name..."
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddClient()}
                  className="text-xs bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
                <Input
                  placeholder="Workspace (e.g. DTC E-commerce)"
                  value={newWorkspace}
                  onChange={(e) => setNewWorkspace(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddClient()}
                  className="text-xs bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={handleAddClient}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs"
                  >
                    <Plus className="w-3 h-3 mr-1" /> Add Client
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsAdding(false)}
                    className="flex-1 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 rounded-lg text-xs"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsAdding(true)}
              className="w-full flex items-center gap-2 px-4 py-3 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-indigo-600 dark:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs font-bold"
            >
              <Plus className="w-4 h-4" /> Add Client / Workspace
            </button>
          )}
        </div>
      )}
    </div>
  );
};
