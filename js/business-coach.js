(()=>{
  const tracks=[["Từ khát vọng đến làm chủ", "Người muốn bắt đầu kinh doanh", "assets/images/coach-training-ops.jpg"], ["Đánh thức mặt bằng", "Người sở hữu mặt bằng", "assets/images/showcase-cafe-facade.webp"], ["Làm chủ bài bản", "Nhà đầu tư tiềm năng", "assets/images/showcase-shelving.webp"]], lessons=[["Chuẩn bị vốn", "assets/images/coach-training-ops.jpg", "Tách vốn setup, hàng hóa, tiền cọc và dự phòng dòng tiền. Không dùng hết vốn cho thi công.", "Bạn có 1,3 tỷ; setup 950 triệu, cọc 90 triệu, hàng hóa 140 triệu. Còn 120 triệu dự phòng.", "Nếu phát sinh 150 triệu, nên làm gì?", ["Ký ngay vì sẽ có doanh thu", "Rà soát ngân sách và giảm quy mô hoặc bổ sung vốn khả thi", "Bỏ dự phòng"], 1, "Thiếu 30 triệu so với phát sinh, cần điều chỉnh phương án trước khi cam kết."], ["Chọn mô hình phù hợp", "assets/images/model-go.jpg", "So sánh diện tích, nhu cầu, lưu lượng và ngân sách; GO 18–36 m², Express 30–60 m², Café 80–120 m², Mart từ 200 m².", "Một mặt bằng 28 m² gần văn phòng, khách mua nhanh vào giờ sáng.", "Mô hình nào đáng khảo sát trước?", ["Mart", "Café", "GO"], 2, "GO phù hợp sơ bộ về diện tích và nhu cầu mua nhanh; vẫn cần thẩm định."], ["Lập kế hoạch kinh doanh", "assets/images/showcase-cafe-layout.webp", "Dự kiến khách/ngày × giá trị đơn hàng × ngày mở cửa; lập chi phí và kịch bản thấp/cơ sở/cao.", "Giả định 200 khách/ngày, đơn 50.000đ, 30 ngày; doanh số 300 triệu/tháng.", "Nếu khách giảm 20%, doanh số còn bao nhiêu?", ["240 triệu", "280 triệu", "300 triệu"], 0, "200 × 80% × 50.000 × 30 = 240 triệu, chưa phải lợi nhuận."], ["Khảo sát vị trí", "assets/images/gallery-facade.jpg", "Quan sát lưu lượng theo khung giờ, khả năng tiếp cận, cạnh tranh, chỗ dừng xe và điều kiện thuê.", "Hai vị trí có cùng giá thuê nhưng một nơi đông xe chạy qua, khó dừng; nơi kia ít xe hơn nhưng khách dễ tiếp cận.", "Nên quyết định thế nào?", ["Chọn nơi đông xe nhất", "Đếm khách có khả năng ghé, khảo sát nhiều khung giờ rồi so sánh", "Chọn nơi đẹp nhất"], 1, "Lưu lượng đi qua không đồng nghĩa lượng khách mua."], ["Hiểu khách hàng quanh mặt bằng", "assets/images/coach-customer-experience.jpg", "Xác định nhóm khách chủ đạo, nhu cầu theo giờ và đối thủ trong khu vực.", "Khu văn phòng đông vào sáng và trưa, vắng buổi tối.", "Nên ưu tiên kiểm chứng nhu cầu nào?", ["Cà phê, bữa sáng và bữa trưa nhanh", "Mua sắm gia đình ban đêm", "Chỉ hàng cao cấp"], 0, "Nhu cầu theo thời điểm giúp chọn danh mục và giờ phục vụ phù hợp."], ["Đánh giá mặt bằng và mô hình", "assets/images/model-express.jpg", "Đối chiếu diện tích, giá thuê, điều khoản, điện nước, pháp lý và khả năng vận hành trước khi đề xuất GO/Express/Café.", "Mặt bằng 45 m² gần khu công nghiệp, giá thuê 18 triệu/tháng.", "Bước tiếp theo hợp lý?", ["Ký thuê ngay", "Chọn Café không cần đo", "Khảo sát nhu cầu, kiểm tra điều kiện thuê và đánh giá Express"], 2, "Express là gợi ý sơ bộ; cần Location Match và thẩm định chính thức."], ["Quản lý chi phí", "assets/images/coach-shopping-space.jpg", "Tách doanh số khỏi thu nhập thực nhận; theo dõi tiền thuê, lương, điện nước, hao hụt và dòng tiền.", "Giả định thu nhập thực nhận 90 triệu/tháng, chi phí 70 triệu/tháng.", "Chênh lệch trước thuế và chi phí chưa tính là bao nhiêu?", ["90 triệu", "20 triệu", "160 triệu"], 1, "90 − 70 = 20 triệu; không đồng nghĩa lợi nhuận ròng."], ["Quản lý hàng hóa", "assets/images/showcase-shelving.webp", "Theo dõi tồn kho, hạn sử dụng, tốc độ bán; ưu tiên xuất hàng hết hạn trước (FEFO).", "King Tart tồn 24 chiếc, 8 chiếc hết hạn sớm hơn.", "Nên xử lý thế nào?", ["Bán lô hết hạn sớm trước nếu còn đạt chất lượng", "Bán hàng mới trước", "Bỏ qua hạn dùng"], 0, "FEFO giảm hao hụt, nhưng tuyệt đối không bán hàng hết hạn."], ["Nhân sự và vận hành", "assets/images/coach-team.jpg", "Lập ca theo giờ cao điểm, đào tạo POS, vệ sinh, kiểm kê và bàn giao ca theo SOP.", "Giờ trưa thường xếp hàng dài, ca chiều lại vắng.", "Giải pháp ưu tiên?", ["Tăng nhân sự mọi ca", "Bỏ kiểm tra vệ sinh", "Điều chỉnh ca theo nhu cầu, theo dõi thời gian chờ"], 2, "Điều phối ca theo dữ liệu giúp cải thiện phục vụ mà không tăng chi phí thiếu kiểm soát."]];let store={
    done:[],notes:{

    },track:0,lesson:0,workshop:null
  };try{
    store={
      ...store,...JSON.parse(localStorage.getItem('ohmeeCoachV1')||'{}')
    }

  }
  catch(e){

  };const $=id=>document.getElementById(id);const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }
  [c]));function save(){
    try{
      localStorage.setItem('ohmeeCoachV1',JSON.stringify(store))
    }
    catch(e){

    }

  }
  function render(){
    let t=store.track,i=t*3+store.lesson,l=lessons[i];$('bcTracks').innerHTML=tracks.map((x,j)=>`<article class="bc-card bc-track ${t===j?'active':''}"><img src="${x[2]}" alt="${x[0]}"><div><small>Learning Track 0${j+1}</small><h3>${x[0]}</h3><p>${x[1]}</p><small>${store.done.filter(k=>Math.floor(k/3)===j).length}/3 bài</small></div><button class="btn ${t===j?'':'alt'}" onclick="bcSelect(${j})">${t===j?'Đang học':'Bắt đầu học'}</button></article>`).join('');$('bcTrackTitle').textContent=tracks[t][0];$('bcSteps').innerHTML=lessons.slice(t*3,t*3+3).map((x,j)=>`<button class="bc-step ${j===store.lesson?'active':''}" onclick="bcOpen(${j})">${store.done.includes(t*3+j)?'✓ ':''}${j+1}. ${x[0]}</button>`).join('');let n=store.done.filter(k=>Math.floor(k/3)===t).length;$('bcProgressText').textContent=`Tiến độ lộ trình: ${n}/3 bài`; $('bcProgress').style.width=n/3*100+'%';$('bcLesson').innerHTML=`<div class="bc-lesson" style="margin-top:20px"><div><img src="${l[1]}" alt="Minh họa ${l[0]}"><p class="bc-muted">Ảnh minh họa từ tài nguyên web OHMEE gốc.</p><h3>${l[0]}</h3><p>${l[2]}</p><div class="bc-case"><b>Tình huống thực hành (giả định)</b><p>${l[3]}</p></div></div><div><h4>${l[4]}</h4>${l[5].map((a,j)=>`<label class="bc-answer"><input type="radio" name="bcQuiz" value="${j}">${
      a
    }
    </label>`).join('')}<button class="btn" onclick="bcCheck()">Kiểm tra đáp án</button><p id="bcFeedback" role="status"></p><label for="bcNotes">Áp dụng vào kế hoạch của tôi</label><textarea id="bcNotes" rows="3" placeholder="Ghi lại việc cần làm, số liệu cần kiểm chứng...">${
      esc(store.notes[i]||'')
    }
    </textarea><div class="bc-actions"><button class="btn alt" onclick="bcSaveNote()">Lưu ghi chú</button><button class="btn" onclick="bcNext()">Bài tiếp theo</button></div><p id="bcNoteStatus" role="status"></p></div></div>`;$('bcProfile').innerHTML=`<p><b>Đã hoàn thành ${store.done.length}/9 bài</b> · Lộ trình hiện tại: ${tracks[t][0]}</p>${
      tracks.map((x,j)=>`<p>${x[0]}: ${store.done.filter(k=>Math.floor(k/3)===j).length}/3</p>`).join('')
    }
    <p>${
      n===3?'Đã hoàn thành lộ trình đang chọn. Bước tiếp theo: đánh giá nguồn lực và đăng ký tư vấn.':'Tiếp tục bài học và bài tập để hoàn thiện hồ sơ học tập.'
    }
    </p>`;renderDashboard();renderOffline();}window.bcSelect=t=>{store.track=t;store.lesson=0;save();render();$('bcLearning').scrollIntoView({behavior:'smooth'})};window.bcOpen=j=>{store.lesson=j;save();render()};window.bcSuggest=()=>{let site=$('site')?.selectedOptions[0]?.textContent||'',goal=$('goal')?.selectedOptions[0]?.textContent||'',exp=$('exp')?.selectedOptions[0]?.textContent||'';bcSelect(/Đã có mặt bằng|Khai thác mặt bằng/.test(site+' '+goal)?1:/Có kinh nghiệm|Đã từng kinh doanh/.test(exp)?2:0)
  };
  window.bcCheck=()=>{
    let a=document.querySelector('input[name=bcQuiz]:checked'),i=store.track*3+store.lesson,l=lessons[i];
    if(!a){
      $('bcFeedback').textContent='Hãy chọn một đáp án.';
      return
    }
    if(+a.value===l[6]){
      store.notes[i]=$('bcNotes').value;
      if(!store.done.includes(i))store.done.push(i);
      save();
      render();
      $('bcFeedback').textContent='Chính xác! '+l[7];
      $('bcFeedback').style.color='#187747'
    }
    else{
      $('bcFeedback').textContent='Chưa đúng. Hãy đọc lại tình huống và thử lại.'
    }

  };
  window.bcSaveNote=()=>{
    store.notes[store.track*3+store.lesson]=$('bcNotes').value;
    save();
    $('bcNoteStatus').textContent='Đã lưu ghi chú trên thiết bị.'
  };
  window.bcNext=()=>{
    bcSaveNote();
    if(store.lesson<2)bcOpen(store.lesson+1);
    else $('bcNoteStatus').textContent='Đã đến bài cuối. Kiểm tra tiến độ trong hồ sơ bên dưới.'
  };
  function renderDashboard(){
    const completed=new Set(store.done.filter(k=>Number.isInteger(k)&&k>=0&&k<9));
    const count=completed.size,pct=Math.round(count/9*100);
    $('bcTotalPct').textContent=pct+'%';
    $('bcTotalCount').textContent=count+'/9 bài hoàn thành';
    $('bcTotalFill').style.width=pct+'%';
    $('bcTotalBar').setAttribute('aria-valuenow',pct);
    const next=Array.from({
      length:9
    },(_,i)=>i).find(i=>!completed.has(i));
    $('bcContinueText').textContent=next===undefined?'Bạn đã hoàn thành cả 3 lộ trình!':'Bài học chưa hoàn thành tiếp theo: '+lessons[next][0];
    $('bcResume').textContent=next===undefined?'Ôn lại bài học':'Tiếp tục học';
    $('bcResume').onclick=()=>bcJump(next??0);
    $('bcDashTracks').innerHTML=tracks.map((t,j)=>{
      const n=[0,1,2].filter(k=>completed.has(j*3+k)).length;return `<div class="bc-dash-item"><h4>${t[0]}</h4><b>${n}/3 bài · ${Math.round(n/3*100)}%</b><div class="bc-progress"><i style="width:${n/3*100}%"></i></div><ul>${lessons.slice(j*3,j*3+3).map((l,k)=>`<li class="${completed.has(j*3+k)?'done':''}"><span>${
        completed.has(j*3+k)?'✓':'○'
      }
      </span><button type="button" onclick="bcJump(${j*3+k})">${l[0]} – ${completed.has(j*3+k)?'Đã hoàn thành':'Chưa hoàn thành'}</button></li>`).join('')}</ul></div>`}).join('')};window.bcJump=i=>{store.track=Math.floor(i/3);
      store.lesson=i%3;
      save();
      render();
      $('bcLearning').scrollIntoView({
        behavior:'smooth'
      })
    };
    function renderOffline(){
      const w=store.workshop;
      const status=$('bcWorkshopStatus');
      status.hidden=!w;
      $('bcOfflineActions').hidden=!w;
      $('bcOfflineActions').style.display=w?'flex':'none';
      if(w){
        status.textContent='Đã lưu nguyện vọng tham gia Offline (demo)\n'+w.name+' · '+w.topic+'\n'+(w.region||'Chưa chọn khu vực')+' · '+(w.availability||'Chưa chọn thời gian')+'\nChưa gửi tới OHMEE. Chưa xác nhận lịch học.';
        const f=$('bcWorkshop');
        f.elements.fullname.value=w.name||'';
        f.elements.phone.value=w.phone||'';
        if(w.topic)f.elements.topic.value=w.topic;
        if(w.region)f.elements.region.value=w.region;
        if(w.availability)f.elements.availability.value=w.availability;

      }

    }
    $('bcWorkshop').addEventListener('submit',e=>{
      e.preventDefault();const f=e.target.elements;store.workshop={
        name:f.fullname.value.trim(),phone:f.phone.value.trim(),topic:f.topic.value,region:f.region.value,availability:f.availability.value
      };save();renderOffline();
    });
    $('bcCancelOffline').onclick=()=>{
      store.workshop=null;
      save();
      $('bcWorkshop').reset();
      renderOffline();

    };
    window.bcExport=()=>{
      let txt='BUSINESS READINESS PROFILE – DEMO\n'+tracks.map((t,j)=>t[0]+': '+store.done.filter(k=>Math.floor(k/3)===j).length+'/3').join('\n')+'\n'+lessons.map((l,i)=>l[0]+': '+(store.done.includes(i)?'Hoàn thành':'Chưa hoàn thành')+' | '+(store.notes[i]||'')).join('\n');
      let u=URL.createObjectURL(new Blob([txt],{
        type:'text/plain;charset=utf-8'
      })),a=document.createElement('a');
      a.href=u;
      a.download='OHMEE_Business_Readiness.txt';
      a.click();
      setTimeout(()=>URL.revokeObjectURL(u),1000)
    };
    render();

  })();
