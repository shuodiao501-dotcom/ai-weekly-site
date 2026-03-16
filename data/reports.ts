export type ReportSectionItem = {
  title: string;
  content: string;
  note?: string;
};

export type ReportSection = {
  name: string;
  intro?: string;
  items: ReportSectionItem[];
};

export type Report = {
  slug: string;
  date: string;
  weekLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
  keyTakeaways: string[];
  sections: ReportSection[];
};

export const reports: Report[] = [
  {
    slug: "2025-11-07",
    date: "2025-11-07",
    weekLabel: "2025.11.01 - 2025.11.07",
    title: "AI行业周报",
    subtitle: "算力基础设施、模型竞争与AI产业链关键变化",
    summary:
      "本周核心主线是全球AI算力基础设施继续扩张，头部厂商通过资本市场与长期合作锁定算力资源，同时模型与应用持续迭代，多模态、Agent与服务器产业链景气延续。",
    tags: ["算力", "GPU", "模型", "产业链"],
    keyTakeaways: [
      "英伟达联合韩国政府及三星、SK等部署约26万块Blackwell GPU，亚太AI算力枢纽加速形成。",
      "Meta、谷歌等头部厂商通过发债等方式支持AI资本开支，算力投资周期持续拉长。",
      "MiniMax、Kimi、Qwen等国产模型持续推新，性能与性价比优势推动其认可度提升。",
      "HBM4、先进制程、液冷与数据中心供电升级共振，服务器产业链景气度维持高位。",
    ],
    sections: [
      {
        name: "重点关注",
        intro: "本周主线集中在算力基础设施扩张、国产模型升级以及中美芯片政策博弈。",
        items: [
          {
            title: "韩国AI算力枢纽建设",
            content:
              "英伟达联合韩国政府及三星、SK、现代、LG等企业推进AI工厂与物理AI合作，规划部署约26万块Blackwell GPU，打造亚洲区域AI枢纽。",
            note: "亚太正在成为全球AI基础设施布局的重要区域，韩国是当前最活跃的节点之一。",
          },
          {
            title: "头部厂商持续扩大资本开支",
            content:
              "Meta、谷歌等海外大厂虽然对AI数据中心电力供应的担忧加剧，但并未削弱资本开支强度，反而通过债务融资等多元化方式保障算力投资。",
            note: "电力约束正在成为新的变量，但不会改变短期继续加码AI基础设施的方向。",
          },
          {
            title: "国产模型持续提升",
            content:
              "MiniMax M2、Kimi K2 Thinking、Qwen3 Max Thinking 等模型持续迭代，在编程、推理与多模态任务上的市场反馈较好。",
            note: "国产模型的海外认可度和使用率都在上升，竞争逐渐从单点能力转向综合效率。",
          },
          {
            title: "中美芯片政策博弈升级",
            content:
              "美国继续强调限制高端芯片出口，中国则强化国产算力扶持与政策支持，围绕Blackwell、高端替代与本土芯片使用的博弈加深。",
            note: "高端芯片政策仍将长期影响AI产业链格局与资本开支路径。",
          },
        ],
      },
      {
        name: "芯片厂商动态",
        intro: "全球云厂商与芯片公司继续强化自研与平台级算力能力。",
        items: [
          {
            title: "英伟达",
            content:
              "与韩国政府、三星、SK集团、现代汽车集团等合作建设AI工厂，并计划为主要韩国科技企业供应超过26万颗AI芯片；Rubin GPU预计明年下半年投产。",
            note: "英伟达正在把AI生态从GPU供货延伸到区域基础设施和产业协同。",
          },
          {
            title: "谷歌",
            content:
              "推出AI芯片Ironwood，可扩展至9216片组成超级Pod，面向大模型训练与高并发推理场景，单芯片峰值算力达到4614 TFLOPs。",
            note: "谷歌持续强化TPU体系，希望降低对单一外部芯片供应链的依赖。",
          },
          {
            title: "AWS / 国产GPU",
            content:
              "AWS投运包含50万颗Trainium2芯片的Project Rainier超级集群；国内GPU公司如沐曦、摩尔线程、燧原等IPO进程推进。",
            note: "云厂商自研芯片与国产GPU资本化都在同步加速。",
          },
        ],
      },
      {
        name: "AI行业头部公司动态",
        intro: "头部科技公司继续围绕算力、电力、能源与国际布局加快扩张。",
        items: [
          {
            title: "微软",
            content:
              "与阿布扎比国家石油公司、未来能源公司及XRG达成协议，加速AI在能源价值链中的部署；同时与Iren、Nscale等合作推进大规模AI云与数据中心项目。",
            note: "微软持续高强度投入AI基础设施，并高度关注算力背后的能源保障。",
          },
          {
            title: "OpenAI",
            content:
              "与软银成立SB OAI Japan，在日本提供企业级AI解决方案；首次与AWS达成合作，从AWS采购大规模算力资源。",
            note: "OpenAI正在多元化其算力来源，减少对单一基础设施伙伴的依赖。",
          },
          {
            title: "CoreWeave / AMD",
            content:
              "CoreWeave与Vast Data签署11.7亿美元协议，补强AI数据平台能力；AMD Q3营收与净利润均超预期，但Q4指引偏保守。",
            note: "Neocloud 与芯片厂商都在高景气中寻找更稳定的长期增长路径。",
          },
        ],
      },
      {
        name: "模型与AI生态",
        intro: "多模态、轻量化与长上下文是近期模型迭代的关键方向。",
        items: [
          {
            title: "MiniMax",
            content:
              "发布Music 2.0音乐模型与Speech 2.6语音模型；M2在编程与工具协同场景表现突出，并具备较强性价比优势。",
            note: "模型竞争正从单纯参数规模走向任务效率与成本控制。",
          },
          {
            title: "Kimi / Qwen / Gemini",
            content:
              "月之暗面推出Kimi Linear注意力架构及Kimi K2 Thinking；阿里上线Qwen3-Max Thinking预览版；谷歌预告Gemini 3将更聚焦复杂多模态Agent能力。",
            note: "下一轮模型竞争核心正在向Agent基座、长上下文与复杂任务执行迁移。",
          },
          {
            title: "华为与底层推理能力",
            content:
              "华为开源UCM推理记忆数据管理技术，围绕KV Cache多级缓存与长序列推理优化推进框架、算力与存储协同。",
            note: "国产生态不仅在模型层追赶，也开始强化推理系统底座。",
          },
        ],
      },
      {
        name: "AI应用行业市场动态",
        intro: "应用层竞争更多体现为平台化整合、Agent工具化和场景深化。",
        items: [
          {
            title: "OpenAI / 阿里 Agent",
            content:
              "OpenAI发布找Bug智能体Aardvark；阿里AgentScope 1.0增加Alias-Agent与多智能体系统Data-Juicer Agent，并强化长期记忆能力。",
            note: "Agent能力正从概念演示走向更接近生产级工具链的阶段。",
          },
          {
            title: "Sora / AI Search / AI工具",
            content:
              "OpenAI推进Sora安卓端扩张并加入角色Cameo功能；谷歌在Chrome AI Mode中加入Agentic能力，并为Gemini Canvas增加PPT生成功能。",
            note: "AI应用竞争正在向搜索、视频生成、生产力工具和平台入口全面扩散。",
          },
          {
            title: "具身智能与垂直应用",
            content:
              "微软继续探索AI伴侣、医疗与能源等前沿应用；小鹏发布第二代Iron人形机器人，将VLA、VLM与VLT能力引入机器人系统。",
            note: "AI应用已从软件界面逐步扩展到物理世界执行与垂直行业场景。",
          },
        ],
      },
      {
        name: "服务器产业链",
        intro: "HBM、先进制程、液冷和供电升级共同驱动服务器产业链景气度上行。",
        items: [
          {
            title: "HBM4与存储",
            content:
              "三星正加速导入1c DRAM设备并推进HBM4量产；SK海力士在HBM4研发与量产上具备领先优势，并在对英伟达谈判中占据上风；美光HBM4量产计划可能延后。",
            note: "高带宽存储仍是AI服务器扩产的核心约束和利润集中环节。",
          },
          {
            title: "先进制程",
            content:
              "台积电预计明年继续提升先进制程报价，三星也在扩充产能并推进英伟达GPU整合验证。",
            note: "先进制程价格与产能趋势将继续影响高端AI芯片供给节奏。",
          },
          {
            title: "液冷与供电",
            content:
              "奇宏电子液冷组件在云厂商中市占率较高，并扩建越南新厂；鸿海高雄K-1项目采用英伟达800V DC电力架构扩建AI数据中心；800V HVDC与SST方案被持续关注。",
            note: "服务器系统级升级已从芯片扩展到散热、供电与整机架构。",
          },
        ],
      },
      {
        name: "政策动态",
        intro: "政策层面短期缓和与长期限制并存，高端芯片监管方向未变。",
        items: [
          {
            title: "中国",
            content:
              "继续调整对美关税相关措施，并保持对国产芯片与AI产业的政策支持方向；在高端芯片与国产算力替代方面，财政和补贴预期仍偏积极。",
            note: "政策仍在朝本土算力生态强化的方向演进。",
          },
          {
            title: "美国",
            content:
              "阶段性调整部分对华关税与限制节奏，但在高端芯片监管上仍保持严格立场，对Blackwell及其他最先进芯片的对华出口限制趋势未改。",
            note: "表面缓和不改变核心技术限制的长期方向。",
          },
          {
            title: "日本",
            content:
              "计划每年投入约1万亿日元支持本土芯片和AI行业发展。",
            note: "日本正在以财政手段系统性支持本土AI与半导体能力追赶。",
          },
        ],
      },
    ],
  },
  {
    slug: "2025-10-11",
    date: "2025-10-11",
    weekLabel: "2025.09.28 - 2025.10.11",
    title: "AI行业周报",
    subtitle: "基础设施、模型、应用与产业链的关键变化",
    summary:
      "本期主线是超大规模算力部署、AI应用平台扩张与服务器产业链景气延续。OpenAI、CoreWeave、Meta 等头部厂商继续通过长期协议和基础设施投入锁定稀缺算力，模型与应用竞争则进一步向平台整合与落地效率演进。",
    tags: ["OpenAI", "芯片", "AI应用", "政策"],
    keyTakeaways: [
      "OpenAI计划未来数年部署6GW AMD GPU算力，并推进韩国等地AI数据中心网络建设，AI基础设施投资进入超大规模阶段。",
      "CoreWeave与Meta签署142亿美元长期算力协议，头部厂商通过长约锁定高端算力资源。",
      "DeepSeek开源TileLang并获华为昇腾支持，国产算力生态在算子和软件适配上持续推进。",
      "台积电2nm制程、HBM与服务器链条景气延续，先进制程、网络与液冷协同升级。",
    ],
    sections: [
      {
        name: "重点关注",
        intro: "这一部分保留本期最关键的趋势判断，帮助读者先抓主线。",
        items: [
          {
            title: "OpenAI基础设施扩张",
            content:
              "OpenAI将在未来数年内部署总计6GW的AMD GPU算力，并与三星、SK海力士等合作，在韩国打造AI数据中心网络，同时推进加拿大和阿根廷等地项目。",
            note: "AI竞争正从模型能力延伸到基础设施布局与长期算力锁定。",
          },
          {
            title: "长约锁定高端算力",
            content:
              "CoreWeave与Meta签下142亿美元长期算力协议，凸显高端算力已成为稀缺战略资源，头部大厂倾向通过长期合同保障供给。",
            note: "算力资源金融化、长期化的趋势正在强化。",
          },
          {
            title: "国产算力生态推进",
            content:
              "DeepSeek开源TileLang并获华为昇腾支持，同时模型升级更强调长上下文效率与API成本下降。",
            note: "国产生态的竞争重点已不只是硬件替代，也包括软件与开发栈适配。",
          },
          {
            title: "产业链景气延续",
            content:
              "台积电2nm制程与存储芯片连续涨价，先进制程、HBM与服务器链条维持高景气。",
            note: "高波动需求下，产业链通过提价与订单管理维持动态平衡。",
          },
        ],
      },
      {
        name: "海内外芯片厂商动态",
        intro: "保留芯片与算力侧的重要公司动态，并增加一层简要解读。",
        items: [
          {
            title: "Rebellions",
            content:
              "韩国AI芯片企业Rebellions获2.5亿美元C轮融资，Arm、三星创投等参与，资金将用于旗舰产品量产与后续产品开发。",
            note: "韩国AI芯片产业正在加速发展，后续值得持续跟踪。",
          },
          {
            title: "OpenAI自研芯片",
            content:
              "OpenAI与三星、SK海力士达成初步协议，同时招募谷歌AI芯片设计团队并交由台积电生产，目标2026年量产，自研芯片初期更可能用于推理。",
            note: "这将成为科技巨头自研芯片路线能否挑战现有市场方案的重要验证。",
          },
          {
            title: "华为产业链",
            content:
              "据内部渠道消息，字节已预订100+套华为A3，Q4订单量预计增至400套。",
            note: "国产算力链条订单变化值得重点跟踪，尤其是服务器与代工环节。",
          },
        ],
      },
      {
        name: "AI行业头部公司动态",
        intro: "这一部分更适合展示头部公司在算力、平台、资本与生态上的动作。",
        items: [
          {
            title: "OpenAI",
            content:
              "将在韩国建设2个数据中心，初期容量20MW；未来数年部署6GW AMD GPU算力；并在加拿大、阿根廷等地推进基础设施与采购布局。",
            note: "OpenAI正在从模型公司加速向全球AI基础设施平台演进。",
          },
          {
            title: "CoreWeave",
            content:
              "与Meta签署142亿美元协议，用于开发和运行先进人工智能模型，合同持续至2031年。",
            note: "Neocloud 在长约模式下的战略价值进一步提升。",
          },
          {
            title: "微软 / Nebius",
            content:
              "微软将GitHub基础设施全面迁移至Azure，同时使用Nebius数据中心进行大语言模型开发。",
            note: "云平台和AI研发基础设施的整合在继续深化。",
          },
        ],
      },
      {
        name: "模型发布与迭代",
        intro: "模型竞争正在从纯能力比拼，转向落地效率、性价比和适配能力。",
        items: [
          {
            title: "DeepSeek",
            content:
              "发布DeepSeek-V3.2-Exp，提高长上下文处理效率，并在初步测试中展示API调用成本降低50%的优势；同时开源TileLang版本算子。",
            note: "更重视性价比与国产算力适配。",
          },
          {
            title: "Anthropic / 智谱 / 蚂蚁",
            content:
              "Claude Sonnet 4.5在代码与智能体能力上继续突破；智谱GLM 4.6强化代码能力与国产芯片适配；蚂蚁推出开源万亿参数推理模型Ring-1T-preview。",
            note: "国内外模型都在朝多模态、推理效率和复杂任务支持方向演进。",
          },
        ],
      },
      {
        name: "AI应用行业市场动态",
        intro: "应用层的重点不只是新产品，而是平台整合与商业场景深化。",
        items: [
          {
            title: "OpenAI应用侧动作",
            content:
              "推出即时结账、SORA2、AgentKit、Apps SDK，覆盖购物、社交、智能体开发与ChatGPT平台化能力。",
            note: "OpenAI正从模型能力提供者，转向覆盖应用入口和开发平台的系统角色。",
          },
          {
            title: "企业办公与具身智能",
            content:
              "谷歌推出Gemini企业版整合办公AI能力；英伟达与Figure等继续推进具身智能相关模型、物理引擎和硬件迭代。",
            note: "企业办公与具身智能是应用落地的重要两端。",
          },
        ],
      },
      {
        name: "服务器产业链动态",
        intro: "服务器链条正从GPU扩展到网络、液冷、整机柜与先进制程的协同升级。",
        items: [
          {
            title: "液冷 / 网络 / 整机",
            content:
              "奇鋐为Rubin Ultra GPU设计微通道冷板；思科推出AI数据中心网络芯片P200；鸿海继续参与OpenAI AI服务器生产与交付。",
            note: "GPU更新加速正带动中下游系统级升级。",
          },
          {
            title: "台积电 / 三星",
            content:
              "台积电2nm制程报价较3nm提升10%-20%，高雄厂投产进度超前；三星与OpenAI围绕星际之门项目展开合作。",
            note: "先进制程与存储链条仍是AI基础设施扩张的关键支撑。",
          },
        ],
      },
      {
        name: "行业政策动态",
        intro: "本期政策重点集中在贸易战与关键技术管制。",
        items: [
          {
            title: "美国",
            content:
              "提出对中国商品加征100%额外关税并实施关键软件出口管制，同时推进GAIN AI法案，要求先进AI芯片优先供应美国企业。",
            note: "若进一步落地，将影响英伟达、AMD等公司的全球市场布局。",
          },
          {
            title: "中国",
            content:
              "扩大稀土相关技术和境外相关稀土物项的出口管制，并对部分先进芯片与AI技术实施逐案审批。",
            note: "产业链博弈正在向更深层次的上游材料与关键技术延伸。",
          },
        ],
      },
    ],
  },
];