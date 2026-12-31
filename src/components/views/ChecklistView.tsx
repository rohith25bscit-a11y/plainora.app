import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { PublicNotice } from '../../types/notice';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input, Select } from '../ui/FormField';
import { Alert } from '../ui/Alert';

interface CustomTask {
  id: string;
  label: string;
  noticeId: string | null;
  completed: boolean;
}

interface ChecklistViewProps {
  notices: PublicNotice[];
  completedIds: Record<string, boolean>;
  onToggleChecklistItem: (id: string) => void;
  onOpenNotice: (noticeId: string) => void;
}

const CUSTOM_TASKS_KEY = 'plainora_custom_tasks_v1';

export function ChecklistView({
  notices,
  completedIds,
  onToggleChecklistItem,
  onOpenNotice,
}: ChecklistViewProps) {
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [newTaskLabel, setNewTaskLabel] = useState('');
  const [newTaskNoticeId, setNewTaskNoticeId] = useState<string>('general');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');

  const [customTasks, setCustomTasks] = useState<CustomTask[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_TASKS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_TASKS_KEY, JSON.stringify(customTasks));
    } catch {
      // Ignore storage errors
    }
  }, [customTasks]);

  const builtInItems = notices.flatMap((notice) =>
    notice.steps.map((item) => ({
      id: item.id,
      label: item.label,
      noticeId: notice.id as string | null,
      noticeTitle: notice.title,
      deadlineDate: notice.dates.deadline,
      completed: Boolean(completedIds[item.id]),
      isCustom: false,
    }))
  );

  const mappedCustomItems = customTasks.map((task) => {
    const linked = task.noticeId ? notices.find((n) => n.id === task.noticeId) : null;
    return {
      id: task.id,
      label: task.label,
      noticeId: task.noticeId,
      noticeTitle: linked ? linked.title : 'Personal / General Task',
      deadlineDate: linked ? linked.dates.deadline : null,
      completed: task.completed,
      isCustom: true,
    };
  });

  const allItems = [...mappedCustomItems, ...builtInItems];

  const completedCount = allItems.filter((item) => item.completed).length;
  const remainingCount = allItems.length - completedCount;
  const progressPercent =
    allItems.length > 0 ? Math.round((completedCount / allItems.length) * 100) : 0;

  const visibleItems = allItems.filter((item) => {
    if (filter === 'pending') return !item.completed;
    if (filter === 'completed') return item.completed;
    return true;
  });

  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newTaskLabel.trim();
    if (!trimmed) return;

    const newTask: CustomTask = {
      id: `custom-${Date.now()}`,
      label: trimmed,
      noticeId: newTaskNoticeId === 'general' ? null : newTaskNoticeId,
      completed: false,
    };
    setCustomTasks((prev) => [newTask, ...prev]);
    setNewTaskLabel('');
  };

  const handleToggleItem = (id: string, isCustom: boolean) => {
    if (isCustom) {
      setCustomTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      );
    } else {
      onToggleChecklistItem(id);
    }
  };

  const handleDeleteCustom = (id: string) => {
    setCustomTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const handleStartEdit = (id: string, currentLabel: string) => {
    setEditingId(id);
    setEditingText(currentLabel);
  };

  const handleSaveEdit = (id: string) => {
    const trimmed = editingText.trim();
    if (!trimmed) return;
    setCustomTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, label: trimmed } : t))
    );
    setEditingId(null);
    setEditingText('');
  };

  const handleResetProgress = () => {
    // Reset custom tasks completion
    setCustomTasks((prev) => prev.map((t) => ({ ...t, completed: false })));
    // Reset built-in completed items
    builtInItems.forEach((item) => {
      if (completedIds[item.id]) onToggleChecklistItem(item.id);
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Checklist</h1>
          <p className="text-sm text-slate-600 mt-1">
            Add custom tasks, track progress across notices, and save automatically in your browser.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
          onClick={handleResetProgress}
          disabled={completedCount === 0}
        >
          Reset Progress
        </Button>
      </div>

      {/* Stats + Progress */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card padding="sm">
          <p className="text-xs font-medium text-slate-500">Completed Tasks</p>
          <p className="text-2xl font-bold text-blue-700 mt-0.5">{completedCount}</p>
        </Card>
        <Card padding="sm">
          <p className="text-xs font-medium text-slate-500">Remaining Tasks</p>
          <p className="text-2xl font-bold text-slate-900 mt-0.5">{remainingCount}</p>
        </Card>
        <Card padding="sm">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-1.5">
            <span>Progress</span>
            <span className="font-bold text-blue-700">{progressPercent}%</span>
          </div>
          <div
            className="w-full h-2.5 bg-blue-50 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Checklist completion progress"
          >
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </Card>
      </div>

      {/* Add Custom Task Form */}
      <Card padding="md">
        <h2 className="text-sm font-bold text-slate-900 mb-3">Add a Custom Task</h2>
        <form onSubmit={handleAddTask} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-6">
            <Input
              label="Task description"
              value={newTaskLabel}
              onChange={(e) => setNewTaskLabel(e.target.value)}
              placeholder="e.g., Print income proof and visit City Hall"
            />
          </div>
          <div className="md:col-span-4">
            <Select
              label="Link to notice (optional)"
              value={newTaskNoticeId}
              onChange={(e) => setNewTaskNoticeId(e.target.value)}
            >
              <option value="general">Personal / General Task</option>
              {notices.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.title}
                </option>
              ))}
            </Select>
          </div>
          <div className="md:col-span-2">
            <Button
              type="submit"
              variant="primary"
              className="w-full"
              leftIcon={<Plus className="w-4 h-4" />}
              disabled={!newTaskLabel.trim()}
            >
              Add
            </Button>
          </div>
        </form>
      </Card>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2" role="group" aria-label="Filter checklist items">
        {(['all', 'pending', 'completed'] as const).map((tab) => (
          <Button
            key={tab}
            variant={filter === tab ? 'primary' : 'outline'}
            size="sm"
            aria-pressed={filter === tab}
            onClick={() => setFilter(tab)}
            className="capitalize"
          >
            {tab}
          </Button>
        ))}
      </div>

      {/* Task List */}
      {visibleItems.length === 0 ? (
        <Alert variant="info" title="No checklist items here">
          Try switching the filter above or add a custom task.
        </Alert>
      ) : (
        <div className="space-y-3">
          {visibleItems.map((item) => {
            const isEditing = editingId === item.id;
            return (
              <Card key={item.id} padding="sm" className={item.completed ? 'bg-blue-50/40' : ''}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => handleToggleItem(item.id, item.isCustom)}
                      aria-label={`Mark "${item.label}" as ${item.completed ? 'incomplete' : 'complete'}`}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      {isEditing ? (
                        <div className="flex items-center gap-2">
                          <Input
                            label="Edit task"
                            hideLabel
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                          />
                          <Button
                            variant="primary"
                            size="sm"
                            aria-label="Save task edit"
                            onClick={() => handleSaveEdit(item.id)}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            aria-label="Cancel edit"
                            onClick={() => setEditingId(null)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ) : (
                        <>
                          <span
                            className={`block text-sm font-medium ${
                              item.completed ? 'line-through text-slate-500' : 'text-slate-900'
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="block text-xs text-slate-500 mt-0.5">
                            {item.isCustom && (
                              <span className="inline-block mr-1.5 text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-blue-100 text-blue-700">
                                Custom
                              </span>
                            )}
                            Linked to: <strong>{item.noticeTitle}</strong>
                            {item.deadlineDate && ` • Due ${item.deadlineDate}`}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 self-start sm:self-center shrink-0">
                    {item.isCustom && !isEditing && (
                      <>
                        <Button
                          variant="ghost"
                          size="sm"
                          aria-label={`Edit "${item.label}"`}
                          onClick={() => handleStartEdit(item.id, item.label)}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          aria-label={`Delete "${item.label}"`}
                          onClick={() => handleDeleteCustom(item.id)}
                          className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </>
                    )}
                    {item.noticeId && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onOpenNotice(item.noticeId!)}
                      >
                        View Notice
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
