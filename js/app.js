const state={
  selectedModel:'OHMEE CAFÉ'
};
function syncLabel(id,v){
  document.getElementById(id).textContent=v;

}
function fmt(n){
  return n.toLocaleString('vi-VN')
}
function pickModel(m){
  const map={
    'GO':'OHMEE GO','EXPRESS':'OHMEE EXPRESS','CAFÉ':'OHMEE CAFÉ','MART':'OHMEE MART'
  };
  document.getElementById('calcModel').value=map[m];
  state.selectedModel=map[m];
  presetModel();
  window.location.hash='taichinh';

}
function presetModel(){
  const model=document.getElementById('calcModel').value;
  state.selectedModel=model;
  const presets={
    'OHMEE CAFÉ':{
      sales:29,rent:25,staff:35,other:12,comm:20
    },'OHMEE EXPRESS':{
      sales:20,rent:18,staff:22,other:9,comm:18
    },'OHMEE GO':{
      sales:15,rent:10,staff:10,other:6,comm:17
    },'OHMEE MART':{
      sales:35,rent:35,staff:45,other:18,comm:16
    }

  }
  [model];
  document.getElementById('salesRange').value=presets.sales;
  syncLabel('salesLabel',presets.sales);
  document.getElementById('rentRange').value=presets.rent;
  syncLabel('rentLabel',presets.rent);
  document.getElementById('staffRange').value=presets.staff;
  syncLabel('staffLabel',presets.staff);
  document.getElementById('otherRange').value=presets.other;
  syncLabel('otherLabel',presets.other);
  document.getElementById('commissionInput').value=presets.comm;
  calcFinance();

}
function calcFinance(){
  const sales=+document.getElementById('salesRange').value;
  const rent=+document.getElementById('rentRange').value;
  const staff=+document.getElementById('staffRange').value;
  const other=+document.getElementById('otherRange').value;
  const commission=(+document.getElementById('commissionInput').value||0)/100;
  const revenue=sales*30;
  const income=revenue*commission;
  const cost=rent+staff+other;
  const remain=income-cost;
  document.getElementById('mRevenue').textContent=fmt(revenue)+'tr';
  document.getElementById('mIncome').textContent=fmt(Math.round(income))+'tr';
  document.getElementById('mCost').textContent=fmt(cost)+'tr';
  document.getElementById('mRemain').textContent=(remain>=0?fmt(Math.round(remain)):'-'+fmt(Math.abs(Math.round(remain))))+'tr';
  const investment=1850;
  const payback=state.selectedModel!=='OHMEE CAFÉ'?'Cần báo giá theo mô hình':remain>0 ? (investment/remain).toFixed(1)+' tháng' : 'Chưa khả thi';
  document.getElementById('paybackText').textContent=state.selectedModel==='OHMEE CAFÉ'&&remain>0 ? '~'+payback : payback;

}
function fillDemo(){
  document.getElementById('name').value='Nguyễn Hoàng Minh';
  document.getElementById('areaSelect').value='Hà Nội';
  document.getElementById('capital').value='1,1–1,5 tỷ đồng';
  document.getElementById('exp').value='Chưa từng làm chủ';
  document.getElementById('site').value='Chưa có mặt bằng';
  document.getElementById('goal').value='Xây dựng sự nghiệp riêng';
  document.getElementById('noteBox').value='Quan tâm mô hình gần khu văn phòng hoặc khu dân cư có lưu lượng ổn định.';
  generateProfile();

}
function generateProfile(){
  const name=(document.getElementById('name').value.trim() || 'Bạn').replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const capital=document.getElementById('capital').value;
  const exp=document.getElementById('exp').value;
  const site=document.getElementById('site').value;
  const goal=document.getElementById('goal').value;
  const area=document.getElementById('areaSelect').value;
  let stage='Chuẩn bị kiến thức';
  let model='OHMEE EXPRESS';
  let reasons=[];
  let next=[];
  if(goal.includes('Khai thác mặt bằng')){
    model='OHMEE MART';
    reasons.push('Bạn đang thiên về việc khai thác tài sản sẵn có.');

  }
  else if(goal.includes('Xây dựng sự nghiệp riêng')){
    model='OHMEE EXPRESS (cần báo giá)';
    reasons.push('Bạn muốn xây dựng một sự nghiệp lâu dài thay vì chỉ tạo thêm thu nhập.');

  }
  else {
    model='OHMEE GO';
    reasons.push('Bạn ưu tiên mức đầu tư gọn và dễ bắt đầu hơn.');

  }
  if(exp==='Chưa từng làm chủ'){
    stage='Chuẩn bị kiến thức';
    reasons.push('Bạn cần bổ sung kiến thức vận hành trước khi bước sang triển khai.');
    next.push('Hoàn thành phần Business Coach cơ bản về vốn, mặt bằng và SOP.');

  }
  else {
    stage='Đánh giá đầu tư';
    reasons.push('Bạn đã có trải nghiệm ban đầu nên có thể đi nhanh sang bước chọn mô hình.');
    next.push('Làm việc với tư vấn viên để thẩm định mô hình và khu vực.');

  }
  if(site==='Chưa có mặt bằng'){
    next.push('Ưu tiên khảo sát thực địa và dùng Location Match để chọn mặt bằng phù hợp.');

  }
  else {
    next.push('Đưa mặt bằng vào quy trình thẩm định và phân tích mô hình ngay.');

  }
  if(capital==='Dưới 1,1 tỷ đồng') next.push('Cần rà soát lại phạm vi đầu tư hoặc chọn mô hình gọn hơn.');
  else if(capital==='Trên 1,5 tỷ đồng') next.push('Bạn có thể cân nhắc mô hình Café hoặc Mart tùy diện tích và khu vực.');
  next.push('Mục tiêu gần nhất: hoàn thiện hồ sơ ban đầu và bước vào giai đoạn tư vấn chính thức.');
  document.getElementById('profileResult').innerHTML=`<span class="tag">Kết quả cá nhân hóa</span><h3>${name} đang ở giai đoạn “${stage}”</h3><p class="subtle">Gợi ý khu vực: ${area} · Mục tiêu: ${goal} · Mô hình đề xuất: <b>${model}</b></p><ul>${reasons.map(r=>`<li>${
    r
  }
  </li>`).join('')}<li>Với hồ sơ hiện tại, Sổ OHMEE ưu tiên mô hình <b>${model}</b> để cân bằng giữa mục tiêu và khả năng triển khai.</li></ul><h4 style="margin:14px 0 8px">3 bước tiếp theo nên làm</h4><ul>${next.map(n=>`<li>${n}</li>`).join('')}</ul><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><a class="btn" href="#lotrinh">Xem lộ trình</a><a class="btn ghost" href="#taichinh">Xem tài chính</a></div>`;

}
const chatbox=document.getElementById('chatbox');
const chatMessages=document.getElementById('chatMessages');
function toggleChat(){
  chatbox.classList.toggle('open');
  if(chatbox.classList.contains('open') && !chatMessages.dataset.init) initChat();

}
function addMsg(text,who='bot'){
  const div=document.createElement('div');
  div.className='msg '+who;
  div.textContent=text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop=chatMessages.scrollHeight;

}
function initChat(){
  chatMessages.dataset.init='1';
  addMsg('Xin chào! Mình là trợ lý AI của Sổ OHMEE.\nMình có thể hướng dẫn về: mô hình cửa hàng, vốn đầu tư, lộ trình nhượng quyền, mặt bằng và các bước chuẩn bị để làm chủ.');

}
function sendQuick(q){
  document.getElementById('chatInput').value=q;
  handleChat();

}
function handleChat(){
  const input=document.getElementById('chatInput');
  const q=input.value.trim();
  if(!q) return;
  addMsg(q,'user');
  input.value='';
  const reply=answer(q);
  setTimeout(()=>addMsg(reply,'bot'),260);

}
function answer(q){
  const t=q.toLowerCase();
  if(t.includes('bắt đầu')) return 'Nếu bạn mới tìm hiểu, hãy đi theo 3 bước này:\n1) Đánh giá hồ sơ ở mục “Đánh giá mức độ sẵn sàng”.\n2) Xem phần “Lộ trình làm chủ chi tiết”.\n3) Chọn mô hình và thử công cụ tài chính để hiểu khả năng đầu tư.';
  if(t.includes('mô hình')) return 'OHMEE có 4 mô hình chính:\n• GO: nhỏ gọn, mua nhanh – đi nhanh\n• EXPRESS: 30–60m², mạnh về đồ ăn tươi\n• CAFÉ: 80–120m², trọng tâm nhượng quyền và trải nghiệm\n• MART: 200m²+, phục vụ mua sắm gia đình\nNếu bạn muốn, mình có thể gợi ý mô hình theo mục tiêu và vốn của bạn.';
  if(t.includes('vốn')||t.includes('chi phí')||t.includes('đầu tư')) return 'Theo catalogue, mô hình OHMEE CAFÉ có tổng suất đầu tư tham chiếu khoảng 1,85 tỷ đồng (chưa VAT). Với mô hình khác, chi phí sẽ thay đổi theo diện tích, vị trí, thiết bị và phương án setup. Bạn cũng có thể dùng công cụ tài chính bên trên để mô phỏng dòng tiền.';
  if(t.includes('lộ trình')||t.includes('quy trình')) return 'Lộ trình nhượng quyền được mô phỏng thành 10 bước: từ tư vấn nhu cầu, khảo sát, xác nhận ý định hợp tác, ký hợp đồng, thẩm định địa điểm, lập ngân sách, đào tạo, thiết kế, thi công đến khai trương và vận hành.';
  if(t.includes('mặt bằng')||t.includes('địa điểm')) return 'Mặt bằng là yếu tố quyết định. Sổ OHMEE khuyên bạn đánh giá 4 điểm: lưu lượng, chân dung khách hàng quanh khu vực, mức thuê và độ phù hợp với mô hình. Nếu chưa có mặt bằng, bạn nên bắt đầu từ khảo sát thực địa và so khớp mô hình trước.';
  if(t.includes('hoa hồng')||t.includes('sop')) return 'Tài liệu OHMEE thể hiện cơ chế thu nhập theo tỷ lệ trên doanh số thuần. Catalogue ghi khoảng 15–25%; brochure nhấn mạnh tổng mức hoàn hoa hồng 25–28% gồm trợ cấp hoặc thưởng SOP. Con số chính thức sẽ phụ thuộc hợp đồng cuối cùng.';
  return 'Mình có thể hỗ trợ bạn về 5 nhóm nội dung: mô hình cửa hàng, vốn đầu tư, lộ trình nhượng quyền, mặt bằng và chính sách vận hành. Bạn có thể hỏi ngắn như: “Cần bao nhiêu vốn?”, “Mô hình nào phù hợp?”, hoặc “Lộ trình nhượng quyền?”.';

}
presetModel();
