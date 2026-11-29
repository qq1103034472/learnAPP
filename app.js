const curriculum=[
{id:'math-arithmetic',subject:'数学',title:'代数运算与符号基础',type:'基础诊断',minutes:30,unlock:null,steps:['整数、小数、分数、正负数混合运算','代数式合并同类项、去括号与因式变形','独立完成6道基础题并标出每一步'],standard:'闭卷正确率达到80%，能说出运算依据'},
{id:'math-equation',subject:'数学',title:'方程、不等式与二次函数',type:'前置补漏',minutes:40,unlock:'math-arithmetic',steps:['回忆方程基本性质','比较等式与不等式的变形规则','一元二次方程、不等式和图象联系练习'],standard:'独立完成并能解释为何变形'},
{id:'math-function',subject:'数学',title:'函数概念与基本性质',type:'必修主干',minutes:45,unlock:'math-equation',steps:['定义域与对应关系','单调性、奇偶性、最大值、最小值','使用图象和代数表达判断'],standard:'能判断并完整说明步骤'},
{id:'physics-units',subject:'物理',title:'单位、矢量与图象基础',type:'基础诊断',minutes:30,unlock:null,steps:['国际单位制与常用换算','矢量有大小和方向；标量只有大小','位移、速度、力的方向与坐标关系'],standard:'单位转换和矢量方向不出错'},
{id:'physics-mechanics',subject:'物理',title:'运动与牛顿定律',type:'必修主干',minutes:50,unlock:'physics-units',steps:['匀变速直线运动公式','受力分析与牛顿第二定律','分析典型超重、失重和连接体问题'],standard:'能画受力图、列方程并检查单位'},
{id:'physics-electric',subject:'物理',title:'静电场与直流电路',type:'必修主干',minutes:50,unlock:'physics-mechanics',steps:['电场力、场强、电势与电势差','串并联电阻与闭合电路欧姆定律','区分电势能和电势的物理意义'],standard:'能用多种方式核对物理量关系'},
{id:'chemistry-tools',subject:'化学',title:'化学式、方程式与物质分类',type:'基础诊断',minutes:35,unlock:null,steps:['元素符号、化合价与化学式','方程式配平和常见反应条件','酸碱盐氧化物的分类与反应'],standard:'能配平并解释反应类型'},
{id:'chemistry-mole',subject:'化学',title:'物质的量与溶液浓度',type:'必修主干',minutes:45,unlock:'chemistry-tools',steps:['物质的量、摩尔质量、粒子数与气体体积','溶液浓度与配制计算','复核单位和量纲'],standard:'基础计算正确率80%以上'},
{id:'chemistry-reaction',subject:'化学',title:'离子反应与氧化还原',type:'必修主干',minutes:45,unlock:'chemistry-mole',steps:['离子存在与共存判断','离子方程式书写','氧化剂、还原剂与电子得失'],standard:'能分辨化学方程式与离子方程式'},
{id:'biology-cells',subject:'生物',title:'细胞的分子基础与结构',type:'基础诊断',minutes:35,unlock:null,steps:['元素、无机物、有机物与细胞膜结构','细胞器分工及膜系统','用结构—功能—实例建立联系'],standard:'能画出细胞结构关系并闭卷复述'},
{id:'biology-energy',subject:'生物',title:'酶、ATP、呼吸与光合作用',type:'必修主干',minutes:50,unlock:'biology-cells',steps:['酶的作用和影响因素','ATP与能量转换','光合作用和呼吸作用的物质能量联系'],standard:'能比较过程并解释曲线与实验'},
{id:'math-trig',subject:'数学',title:'三角函数与恒等变换',type:'必修主干',minutes:50,unlock:'math-function',steps:['任意角、弧度制和三角函数定义','诱导公式与同角关系','图象性质及简单恒等变换'],standard:'能准确判定象限符号并完成变换'},
{id:'math-vector',subject:'数学',title:'向量与解三角形',type:'必修主干',minutes:50,unlock:'math-trig',steps:['向量线性运算和数量积','基本定理、坐标和几何应用','正弦定理、余弦定理'],standard:'能正确选择向量或几何方法'},
{id:'math-sequence',subject:'数学',title:'数列与等差等比数列',type:'选择性必修',minutes:45,unlock:'math-function',steps:['数列通项与递推','等差数列与等比数列公式','通项、前n项和及应用'],standard:'能区分并独立应用公式'},
{id:'math-calculus',subject:'数学',title:'导数与微积分基础',type:'高三/高阶独立模块',minutes:60,unlock:'math-function',steps:['变化率和导数几何意义','基本求导与复合求导','函数单调性、极值、积分基础'],standard:'先修条件满足后才能进入此模块'},
{id:'math-statistics',subject:'数学',title:'随机变量、概率与统计推断',type:'高三/高阶独立模块',minutes:60,unlock:'math-function',steps:['随机变量与分布列','期望、方差与常见分布','参数估计、假设检验和回归应用按版本确认'],standard:'先区分描述统计与推断统计'},
];

const progress=JSON.parse(localStorage.getItem('learnProgress')||'{}');
let active='全部';
function unlocked(t){if(!t.unlock)return true;return progress[t.unlock]===3}
function completed(t){return progress[t.id]||0}
function save(){localStorage.setItem('learnProgress',JSON.stringify(progress));render()}
function subjects(){return ['全部',...new Set(curriculum.map(x=>x.subject))]}
function renderSubjects(){document.querySelector('#subjects').innerHTML=subjects().map(s=>`<button class="subject ${active===s?'active':''}" data-subject="${s}">${s}</button>`).join('');document.querySelectorAll('[data-subject]').forEach(b=>b.onclick=()=>{active=b.dataset.subject;render()})}
function render(){renderSubjects();const visible=curriculum.filter(t=>active==='全部'||t.subject===active);document.querySelector('#taskList').innerHTML=visible.map(t=>{const state=completed(t),ok=unlocked(t);return `<article class="task ${ok?'':'locked'}"><span class="badge">${t.type}</span><h3>${ok?'':'🔒 '}${t.title}</h3><div class="meta">${t.subject} · ${t.minutes}分钟 ·掌握度 ${state}/3</div><div class="progress"><i style="width:${state*33.333}%"></i></div><div class="actions"><button class="secondary" ${ok?'':'disabled'} onclick="toggleDetail('${t.id}')">查看任务</button><button class="primary" ${ok?'':'disabled'} onclick="startRecord('${t.id}')">录音回忆</button><button class="secondary" ${ok?'':'disabled'} onclick="setMastery('${t.id}',${Math.min(3,state+1)})">提升掌握度</button></div><div class="detail" id="detail-${t.id}"><ol>${t.steps.map(s=>`<li>${s}</li>`).join('')}</ol><b>过关标准：</b>${t.standard}</div></article>`}).join('');const total=curriculum.length,done=curriculum.filter(t=>completed(t)>=3).length;document.querySelector('#overall').innerHTML=`已通关 ${done}/${total}<div class="progress"><i style="width:${done/total*100}%"></i></div>`}
window.toggleDetail=id=>document.querySelector('#detail-'+id).classList.toggle('open');
window.setMastery=(id,n)=>{progress[id]=n;save()};
window.startRecord=async id=>{if(!navigator.mediaDevices?.getUserMedia){alert('当前浏览器不支持录音');return}try{await navigator.mediaDevices.getUserMedia({audio:true});alert('录音权限已开启。下一版可保存录音文件；本版先完成口述回忆和掌握度记录。')}catch(e){alert('未获得录音权限，请在浏览器设置中允许麦克风。')}};
render();
