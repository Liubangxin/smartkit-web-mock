import { useState, useMemo } from 'react';
import type { DeviceData } from '../types';
import './DeviceListPage.css';

const sidebarItems = ['存储', '存储服务器', 'AI存储'];
const tableColumns = ['型号', '版本号', '名称', 'IP地址', '序列号', '用户名', '端口'];

export function DeviceListPage() {
  const [devices, setDevices] = useState<DeviceData[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSidebar, setActiveSidebar] = useState(0);

  const [showModal, setShowModal] = useState(false);
  const [modalStep, setModalStep] = useState<1 | 2>(1);
  const [form, setForm] = useState({
    addMethod: 'specify-ip',
    proxy: 'no-proxy',
    ip: '',
    startIp: '',
    endIp: '',
    importFilePath: '',
    username: '',
    password: '',
    port: '22',
    verifyCert: 'no',
    needDebugPassword: false,
    debugPassword: '',
    switchToRoot: false,
    rootPassword: '',
  });

  const filtered = useMemo(() => {
    if (!searchTerm) return devices;
    const t = searchTerm.toLowerCase();
    return devices.filter((d) =>
      d.model.toLowerCase().includes(t) ||
      d.name.toLowerCase().includes(t) ||
      d.ip.toLowerCase().includes(t) ||
      d.serialNumber.toLowerCase().includes(t)
    );
  }, [devices, searchTerm]);

  const toggleSelectAll = () => {
    if (selectedIds.size === filtered.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map((d) => d.id)));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const openAddModal = () => {
    setForm({
      addMethod: 'specify-ip',
      proxy: 'no-proxy',
      ip: '',
      startIp: '',
      endIp: '',
      importFilePath: '',
      username: '',
      password: '',
      port: '22',
      verifyCert: 'no',
      needDebugPassword: false,
      debugPassword: '',
      switchToRoot: false,
      rootPassword: '',
    });
    setModalStep(1);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalStep(1);
  };

  const goNext = () => {
    if (form.addMethod === 'specify-ip' && !form.ip.trim()) {
      alert('请输入IP地址');
      return;
    }
    if (form.addMethod === 'ip-range') {
      if (!form.startIp.trim() || !form.endIp.trim()) {
        alert('请输入起始和结束IP地址');
        return;
      }
    }
    if (form.addMethod === 'batch-import' && !form.importFilePath.trim()) {
      alert('请选择导入文件');
      return;
    }
    setModalStep(2);
  };

  const goBack = () => {
    setModalStep(1);
  };

  const addDevice = () => {
    if (!form.username.trim()) {
      alert('请输入用户名');
      return;
    }
    const device: DeviceData = {
      id: Date.now().toString(),
      model: 'OceanStor Dorado',
      version: '1.0.0',
      name: `device-${form.ip || form.startIp}`,
      ip: form.ip || form.startIp,
      serialNumber: 'SN' + Math.random().toString(36).slice(2, 11).toUpperCase(),
      username: form.username,
      port: parseInt(form.port) || 22,
    };
    setDevices((prev) => [...prev, device]);
    closeModal();
  };

  const removeDevices = () => {
    if (selectedIds.size === 0) { alert('请选择要移除的设备'); return; }
    if (confirm(`确定要移除 ${selectedIds.size} 个设备吗？`)) {
      setDevices((prev) => prev.filter((d) => !selectedIds.has(d.id)));
      setSelectedIds(new Set());
    }
  };

  return (
    <div className="device-list-layout">
      <aside className="sidebar">
        {sidebarItems.map((item, i) => (
          <div key={i} className={`sidebar-item${i === activeSidebar ? ' active' : ''}`} onClick={() => setActiveSidebar(i)}>
            {item}
          </div>
        ))}
      </aside>

      <main className="device-list-content">
        <div className="toolbar">
          <button className="toolbar-btn primary" onClick={openAddModal}>⊕ 添加</button>
          <button className="toolbar-btn">✏️ 修改</button>
          <button className="toolbar-btn" onClick={removeDevices}>⊖ 移除</button>
          <button className="toolbar-btn">🔄 更新</button>
          <span className="toolbar-sep" />
          <button className="toolbar-btn">📥 批量导入</button>
          <button className="toolbar-btn">📄 获取导入模板</button>
        </div>

        <div className="stats-bar">
          <span className="stats-label">总数: <strong>{devices.length}</strong></span>
          <span className="stats-label">选中数: <strong>{selectedIds.size}</strong></span>
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="请输入关键字搜索" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th className="cb-cell"><input type="checkbox" checked={filtered.length > 0 && selectedIds.size === filtered.length} onChange={toggleSelectAll} /></th>
              {tableColumns.map((col) => <th key={col}>{col}</th>)}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={8} style={{ textAlign: 'center', padding: 40, color: '#999' }}>暂无设备数据</td></tr>
            ) : (
              filtered.map((d) => (
                <tr key={d.id}>
                  <td className="cb-cell"><input type="checkbox" checked={selectedIds.has(d.id)} onChange={() => toggleSelect(d.id)} /></td>
                  <td>{d.model}</td>
                  <td>{d.version}</td>
                  <td>{d.name}</td>
                  <td>{d.ip}</td>
                  <td>{d.serialNumber}</td>
                  <td>{d.username}</td>
                  <td>{d.port}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Add Device Dialog */}
        {showModal && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="add-dialog" onClick={(e) => e.stopPropagation()}>
              <div className="dialog-titlebar">
                <span className="dialog-title">
                  {modalStep === 1 ? '添加设备 步骤 2-1：基本信息' : '添加设备 步骤 2-2：配置信息'}
                </span>
                <button className="dialog-close-btn" onClick={closeModal}>✕</button>
              </div>

              <div className="dialog-content">
                {modalStep === 1 && (
                  <>
                    <div className="dialog-heading">基本信息</div>
                    <div className="dialog-subheading">请输入IP地址和代理，支持IPv6。</div>

                    <div className="fieldset-group">
                      <div className="fieldset-legend">添加方式</div>

                      <label className="radio-label">
                        <input type="radio" name="addMethod" value="specify-ip"
                          checked={form.addMethod === 'specify-ip'}
                          onChange={(e) => setForm({ ...form, addMethod: e.target.value })} />
                        <span>指定IP地址(指定设备管理IP地址进行添加)</span>
                      </label>
                      {form.addMethod === 'specify-ip' && (
                        <div className="form-field conditional">
                          <span className="field-label">IP地址:</span>
                          <input className="field-input" type="text" placeholder=""
                            value={form.ip} onChange={(e) => setForm({ ...form, ip: e.target.value })} />
                        </div>
                      )}

                      <label className="radio-label">
                        <input type="radio" name="addMethod" value="ip-range"
                          checked={form.addMethod === 'ip-range'}
                          onChange={(e) => setForm({ ...form, addMethod: e.target.value })} />
                        <span>指定IP段(指定设备管理IP地址段进行添加)</span>
                      </label>
                      {form.addMethod === 'ip-range' && (
                        <div className="conditional-fields">
                          <div className="form-field">
                            <span className="field-label">起始IP地址:</span>
                            <input className="field-input" type="text" placeholder=""
                              value={form.startIp} onChange={(e) => setForm({ ...form, startIp: e.target.value })} />
                          </div>
                          <div className="form-field">
                            <span className="field-label">结束IP地址:</span>
                            <input className="field-input" type="text" placeholder=""
                              value={form.endIp} onChange={(e) => setForm({ ...form, endIp: e.target.value })} />
                          </div>
                        </div>
                      )}

                      <label className="radio-label">
                        <input type="radio" name="addMethod" value="batch-import"
                          checked={form.addMethod === 'batch-import'}
                          onChange={(e) => setForm({ ...form, addMethod: e.target.value })} />
                        <span>批量导入</span>
                      </label>
                      {form.addMethod === 'batch-import' && (
                        <div className="form-field conditional">
                          <span className="field-label">导入文件路径:</span>
                          <input className="field-input" type="text" placeholder="点击此处选择文件。"
                            value={form.importFilePath} onChange={(e) => setForm({ ...form, importFilePath: e.target.value })} />
                          <button className="btn btn-secondary btn-sm">上传</button>
                          <a className="link-icon" href="#" onClick={(e) => e.preventDefault()}>
                            📋 模板
                          </a>
                        </div>
                      )}
                    </div>

                    <div className="fieldset-group">
                      <div className="fieldset-legend">代理选择</div>

                      <label className="radio-label">
                        <input type="radio" name="proxy" value="no-proxy"
                          checked={form.proxy === 'no-proxy'}
                          onChange={(e) => setForm({ ...form, proxy: e.target.value })} />
                        <span>不使用代理</span>
                      </label>

                      <label className="radio-label">
                        <input type="radio" name="proxy" value="ssh-jump"
                          checked={form.proxy === 'ssh-jump'}
                          onChange={(e) => setForm({ ...form, proxy: e.target.value })} />
                        <span>SSH跳转</span>
                      </label>
                      {form.proxy === 'ssh-jump' && (
                        <div className="form-field conditional">
                          <select className="field-select" disabled>
                            <option value="">请选择</option>
                          </select>
                          <a className="link-text" href="#" onClick={(e) => e.preventDefault()}>配置</a>
                        </div>
                      )}
                    </div>

                    <a className="auth-config-link" href="#" onClick={(e) => e.preventDefault()}>自定义鉴权配置</a>
                  </>
                )}

                {modalStep === 2 && (
                  <>
                    <div className="dialog-heading">配置信息</div>
                    <div className="dialog-subheading">请输入设备的用户名、密码和端口。</div>

                    <div className="fieldset-group">
                      <div className="fieldset-legend">登录信息</div>

                      <div className="form-field">
                        <span className="field-label">用户名:</span>
                        <input className="field-input" type="text" autoFocus
                          value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
                      </div>

                      <div className="form-field">
                        <span className="field-label">密码:</span>
                        <input className="field-input" type="password"
                          value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                      </div>

                      <div className="form-field">
                        <span className="field-label">端口:</span>
                        <input className="field-input" type="text"
                          value={form.port} onChange={(e) => setForm({ ...form, port: e.target.value })} />
                      </div>

                      <div className="form-field">
                        <span className="field-label">是否需要校验证书:</span>
                        <span className="help-icon" title="校验证书用于验证设备身份">?</span>
                        <label className="radio-inline">
                          <input type="radio" name="verifyCert" value="yes"
                            checked={form.verifyCert === 'yes'}
                            onChange={(e) => setForm({ ...form, verifyCert: e.target.value })} />
                          <span>是</span>
                        </label>
                        <label className="radio-inline">
                          <input type="radio" name="verifyCert" value="no"
                            checked={form.verifyCert === 'no'}
                            onChange={(e) => setForm({ ...form, verifyCert: e.target.value })} />
                          <span>否</span>
                        </label>
                      </div>

                      <label className="checkbox-label">
                        <input type="checkbox"
                          checked={form.needDebugPassword}
                          onChange={(e) => setForm({ ...form, needDebugPassword: e.target.checked, debugPassword: '' })} />
                        <span>需要调试密码</span>
                        <a className="link-text" href="#" onClick={(e) => e.preventDefault()}>
                          (查看需要调试密码的设备)
                        </a>
                      </label>
                      {form.needDebugPassword && (
                        <div className="form-field">
                          <span className="field-label">调试密码:</span>
                          <input className="field-input" type="password"
                            value={form.debugPassword} onChange={(e) => setForm({ ...form, debugPassword: e.target.value })} />
                        </div>
                      )}

                      <label className="checkbox-label">
                        <input type="checkbox"
                          checked={form.switchToRoot}
                          onChange={(e) => setForm({ ...form, switchToRoot: e.target.checked, rootPassword: '' })} />
                        <span>切换到root用户</span>
                        <span className="checkbox-hint">(仅BCManager和Cantian引擎需要)</span>
                      </label>
                      {form.switchToRoot && (
                        <div className="form-field">
                          <span className="field-label">root密码:</span>
                          <input className="field-input" type="password"
                            value={form.rootPassword} onChange={(e) => setForm({ ...form, rootPassword: e.target.value })} />
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="dialog-btn-bar">
                <button className="btn btn-secondary" onClick={closeModal}>取消(C)</button>
                {modalStep === 1 && <button className="btn btn-primary" onClick={goNext}>下一步(N)</button>}
                {modalStep === 2 && (
                  <>
                    <button className="btn btn-secondary" onClick={goBack}>上一步(P)</button>
                    <button className="btn btn-primary" onClick={addDevice}>完成(F)</button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
