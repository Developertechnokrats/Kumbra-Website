import React, { useState, useEffect } from 'react';
import { Mail, Send, Inbox, FileText, RefreshCw, Plus, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Email {
  id: string;
  direction: 'outbound' | 'inbound';
  from_email: string;
  from_name: string | null;
  to_email: string;
  to_name: string | null;
  subject: string;
  body_text: string | null;
  body_html: string | null;
  status: string;
  error_message: string | null;
  created_at: string;
}

interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body_html: string;
  body_text: string;
  category: string;
  variables: string[];
  active: boolean;
}

export default function AdminEmail() {
  const [activeTab, setActiveTab] = useState<'compose' | 'inbox' | 'sent' | 'templates'>('compose');
  const [emails, setEmails] = useState<Email[]>([]);
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [showCompose, setShowCompose] = useState(false);

  const [formData, setFormData] = useState({
    to: '',
    to_name: '',
    subject: '',
    text: '',
    html: '',
  });

  const [templateVariables, setTemplateVariables] = useState<Record<string, string>>({});

  useEffect(() => {
    loadEmails();
    loadTemplates();
  }, [activeTab]);

  const loadEmails = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from('emails')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (activeTab === 'inbox') {
        query = query.eq('direction', 'inbound');
      } else if (activeTab === 'sent') {
        query = query.eq('direction', 'outbound');
      }

      const { data, error } = await query;

      if (error) throw error;
      setEmails(data || []);
    } catch (error) {
      console.error('Error loading emails:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadTemplates = async () => {
    try {
      const { data, error } = await supabase
        .from('email_templates')
        .select('*')
        .eq('active', true)
        .order('name');

      if (error) throw error;
      setTemplates(data || []);
    } catch (error) {
      console.error('Error loading templates:', error);
    }
  };

  const handleTemplateSelect = (templateId: string) => {
    const template = templates.find(t => t.id === templateId);
    if (template) {
      setSelectedTemplate(templateId);
      setFormData({
        ...formData,
        subject: template.subject,
        text: template.body_text,
        html: template.body_html,
      });

      const vars: Record<string, string> = {};
      template.variables.forEach((v: string) => {
        vars[v] = '';
      });
      setTemplateVariables(vars);
    }
  };

  const sendEmail = async () => {
    setLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        alert('Please log in to send emails');
        return;
      }

      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-email`;

      const payload: any = {
        to: formData.to,
        to_name: formData.to_name || undefined,
        subject: formData.subject,
        text: formData.text,
        html: formData.html,
      };

      if (selectedTemplate) {
        payload.template_id = selectedTemplate;
        payload.template_variables = templateVariables;
      }

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        alert('Email sent successfully!');
        setFormData({ to: '', to_name: '', subject: '', text: '', html: '' });
        setSelectedTemplate('');
        setTemplateVariables({});
        setShowCompose(false);
        loadEmails();
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to send email');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="border-b border-gray-200 bg-gray-50 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Mail className="w-8 h-8 text-blue-600" />
                <h1 className="text-3xl font-bold text-gray-900">Email Management</h1>
              </div>
              <button
                onClick={() => setShowCompose(!showCompose)}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                {showCompose ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                <span>{showCompose ? 'Close' : 'Compose'}</span>
              </button>
            </div>
          </div>

          <div className="border-b border-gray-200">
            <div className="flex space-x-1 p-4">
              <button
                onClick={() => { setActiveTab('compose'); setShowCompose(true); }}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'compose'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Send className="w-5 h-5" />
                <span>Compose</span>
              </button>
              <button
                onClick={() => { setActiveTab('inbox'); setShowCompose(false); }}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'inbox'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Inbox className="w-5 h-5" />
                <span>Inbox</span>
              </button>
              <button
                onClick={() => { setActiveTab('sent'); setShowCompose(false); }}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'sent'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Mail className="w-5 h-5" />
                <span>Sent</span>
              </button>
              <button
                onClick={() => { setActiveTab('templates'); setShowCompose(false); }}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'templates'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FileText className="w-5 h-5" />
                <span>Templates</span>
              </button>
              <button
                onClick={loadEmails}
                className="ml-auto flex items-center space-x-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          <div className="p-6">
            {showCompose && (
              <div className="mb-6 bg-gray-50 p-6 rounded-lg">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Compose Email</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Template (Optional)
                    </label>
                    <select
                      value={selectedTemplate}
                      onChange={(e) => handleTemplateSelect(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">No Template (Custom Email)</option>
                      {templates.map((template) => (
                        <option key={template.id} value={template.id}>
                          {template.name} ({template.category})
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedTemplate && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <p className="text-sm font-medium text-yellow-900 mb-2">Template Variables</p>
                      <div className="grid grid-cols-2 gap-4">
                        {Object.keys(templateVariables).map((key) => (
                          <div key={key}>
                            <label className="block text-sm text-gray-700 mb-1">
                              {key}
                            </label>
                            <input
                              type="text"
                              value={templateVariables[key]}
                              onChange={(e) =>
                                setTemplateVariables({
                                  ...templateVariables,
                                  [key]: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 border border-gray-300 rounded"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        To Email *
                      </label>
                      <input
                        type="email"
                        value={formData.to}
                        onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        To Name
                      </label>
                      <input
                        type="text"
                        value={formData.to_name}
                        onChange={(e) => setFormData({ ...formData, to_name: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Plain Text Body *
                    </label>
                    <textarea
                      value={formData.text}
                      onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                      rows={6}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      HTML Body (Optional)
                    </label>
                    <textarea
                      value={formData.html}
                      onChange={(e) => setFormData({ ...formData, html: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                      placeholder="<html>...</html>"
                    />
                  </div>

                  <button
                    onClick={sendEmail}
                    disabled={loading || !formData.to || !formData.subject || !formData.text}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'templates' ? (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Email Templates</h2>
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{template.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">{template.subject}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                            {template.category}
                          </span>
                          {template.variables.length > 0 && (
                            <span className="text-xs text-gray-500">
                              Variables: {template.variables.join(', ')}
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setShowCompose(true);
                          setActiveTab('compose');
                          handleTemplateSelect(template.id);
                        }}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        Use Template
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {loading ? (
                  <div className="text-center py-12">
                    <RefreshCw className="w-8 h-8 animate-spin mx-auto text-blue-600" />
                    <p className="text-gray-600 mt-4">Loading emails...</p>
                  </div>
                ) : emails.length === 0 ? (
                  <div className="text-center py-12">
                    <Mail className="w-16 h-16 mx-auto text-gray-400" />
                    <p className="text-gray-600 mt-4">No emails found</p>
                  </div>
                ) : (
                  emails.map((email) => (
                    <div
                      key={email.id}
                      className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <span
                              className={`text-xs font-medium px-2 py-1 rounded ${
                                email.direction === 'inbound'
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-blue-100 text-blue-700'
                              }`}
                            >
                              {email.direction}
                            </span>
                            <span
                              className={`text-xs font-medium px-2 py-1 rounded ${
                                email.status === 'delivered'
                                  ? 'bg-green-100 text-green-700'
                                  : email.status === 'failed'
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-yellow-100 text-yellow-700'
                              }`}
                            >
                              {email.status}
                            </span>
                          </div>
                          <h3 className="font-semibold text-gray-900">{email.subject}</h3>
                          <div className="text-sm text-gray-600 mt-1">
                            <p>
                              <span className="font-medium">From:</span>{' '}
                              {email.from_name || email.from_email}
                            </p>
                            <p>
                              <span className="font-medium">To:</span>{' '}
                              {email.to_name || email.to_email}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {formatDate(email.created_at)}
                            </p>
                          </div>
                          {email.error_message && (
                            <p className="text-sm text-red-600 mt-2">{email.error_message}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
