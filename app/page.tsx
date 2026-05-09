import { Carousel } from "./Carousel";

export default function Home() {
  return (
    <>
      <header className="topbar">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#top" aria-label="泡泡爪宠物洗护店首页">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="11" cy="15" r="4" />
                <circle cx="6" cy="9" r="2" />
                <circle cx="11" cy="7" r="2" />
                <circle cx="16" cy="9" r="2" />
                <circle cx="18.5" cy="14" r="1.8" />
              </svg>
            </span>
            泡泡爪宠物洗护
          </a>
          <div className="links">
            <a href="#services">服务</a>
            <a href="#prices">价格</a>
            <a href="#gallery">环境</a>
            <a href="#reviews">评价</a>
            <a href="#booking">预约</a>
          </div>
          <a className="nav-cta" href="#booking">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 2v4" />
              <path d="M16 2v4" />
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M3 10h18" />
            </svg>
            立即预约
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="泡泡爪宠物洗护店">
          <div className="hero-inner">
            <div className="hero-copy">
              <span className="eyebrow">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m12 2 3.09 6.26L22 9.27l-5 4.88 1.18 6.88L12 17.77l-6.18 3.26L7 14.15 2 9.27l6.91-1.01L12 2z" />
                </svg>
                上海社区宠物洗护门店
              </span>
              <h1>把毛孩子洗得干净，也哄得开心。</h1>
              <p className="lead">
                犬猫基础洗护、精修造型、皮毛养护和寄养前护理一站完成。透明隔间、低噪吹干、用品一客一消毒。
              </p>
              <div className="hero-actions">
                <a className="button" href="#booking">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.11 5.18 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.6a2 2 0 0 1-.45 2.11L9 10.7a16 16 0 0 0 4.3 4.3l1.27-1.27a2 2 0 0 1 2.11-.45c.83.29 1.7.5 2.6.62A2 2 0 0 1 22 16.92z" />
                  </svg>
                  预约洗护
                </a>
                <a className="button secondary" href="#prices">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 12V8H6a2 2 0 0 1 0-4h12v4" />
                    <path d="M6 8h14v12H6a2 2 0 0 1-2-2V6" />
                    <path d="M18 12h.01" />
                  </svg>
                  查看价格
                </a>
              </div>
              <div className="hero-stats" aria-label="门店亮点">
                <div className="stat">
                  <strong>45min</strong>
                  <span>小型犬基础洗护</span>
                </div>
                <div className="stat">
                  <strong>1 对 1</strong>
                  <span>美容师全程照看</span>
                </div>
                <div className="stat">
                  <strong>24h</strong>
                  <span>护理后状态回访</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="wrap">
            <div className="section-head">
              <h2>常用洗护服务</h2>
              <p>从日常清洁到换季护理，按宠物体型、毛量和皮肤状态匹配流程。</p>
            </div>
            <div className="services">
              <article className="card">
                <div className="icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 11h.01" />
                    <path d="M15 11h.01" />
                    <path d="M11 15h2" />
                    <path d="M19 6.2c1.4 1.2 2 3 2 4.8 0 5-4 9-9 9s-9-4-9-9c0-1.8.6-3.6 2-4.8" />
                    <path d="M7 7 5 3" />
                    <path d="m17 7 2-4" />
                  </svg>
                </div>
                <h3>基础洗护</h3>
                <p>梳毛、洗浴、吹干、耳道清洁、指甲修剪、脚底毛清理。</p>
              </article>
              <article className="card">
                <div className="icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4.5 5.5 18 19" />
                    <path d="M4.5 18.5 18 5" />
                    <circle cx="7" cy="7" r="3" />
                    <circle cx="7" cy="17" r="3" />
                  </svg>
                </div>
                <h3>精修造型</h3>
                <p>泰迪、比熊、雪纳瑞、长毛猫轮廓修剪，保留自然蓬松感。</p>
              </article>
              <article className="card">
                <div className="icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <h3>皮毛养护</h3>
                <p>干燥、打结、掉毛期护理，使用温和配方和分区吹护。</p>
              </article>
              <article className="card">
                <div className="icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 20h12" />
                    <path d="M8 20V9a4 4 0 0 1 8 0v11" />
                    <path d="M8 13h8" />
                    <path d="M5 9h14" />
                  </svg>
                </div>
                <h3>到店接送</h3>
                <p>周边 3 公里可预约接送，完成后发送护理照片和注意事项。</p>
              </article>
            </div>
          </div>
        </section>

        <section id="prices" className="price-band">
          <div className="wrap">
            <div className="section-head">
              <h2>清晰价格</h2>
              <p>到店先评估毛量和打结情况，确认后再开始服务。</p>
            </div>
            <div className="price-grid">
              <div className="price-table" aria-label="洗护价格表">
                <div className="price-row header">
                  <span>项目</span>
                  <span>适用对象</span>
                  <span>起步价</span>
                </div>
                <div className="price-row">
                  <strong>犬类基础洗护</strong>
                  <span>小 / 中 / 大型犬</span>
                  <span>¥88 / ¥128 / ¥188</span>
                </div>
                <div className="price-row">
                  <strong>猫咪温和洗护</strong>
                  <span>短毛 / 长毛猫</span>
                  <span>¥168 / ¥228</span>
                </div>
                <div className="price-row">
                  <strong>精修造型</strong>
                  <span>犬猫局部或全身</span>
                  <span>¥168 起</span>
                </div>
                <div className="price-row">
                  <strong>皮毛护理包</strong>
                  <span>去浮毛、护毛、除味</span>
                  <span>¥69 起</span>
                </div>
              </div>
              <aside className="feature-panel">
                <h3>会员次卡更适合高频洗护家庭。</h3>
                <p>开卡赠送一次牙齿清洁，生日月享造型 8 折。多宠家庭可共用余额。</p>
                <div className="checks">
                  <div className="check">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m20 6-11 11-5-5" />
                    </svg>
                    <span>敏感皮肤可自带浴液或选择低敏护理</span>
                  </div>
                  <div className="check">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m20 6-11 11-5-5" />
                    </svg>
                    <span>打结、剃毛、药浴等特殊项目提前报价</span>
                  </div>
                  <div className="check">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m20 6-11 11-5-5" />
                    </svg>
                    <span>洗护完成后提供毛发、耳道、皮肤状态记录</span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="gallery">
          <div className="wrap">
            <div className="section-head">
              <h2>明亮、干净、能看见全过程</h2>
              <p>洗护区和等候区分离，犬猫分时段接待，减少陌生环境带来的紧张。</p>
            </div>
            <Carousel />
          </div>
        </section>

        <section id="reviews" className="reviews-band">
          <div className="wrap">
            <div className="section-head">
              <h2>附近宠物家庭的真实反馈</h2>
              <p>每次洗护后记录服务细节和宠物状态，方便下次继续照顾它的小习惯。</p>
            </div>
            <div className="rating-summary" aria-label="客户综合评分">
              <div>
                <strong>4.9</strong>
                <span>综合评分</span>
              </div>
              <div className="rating-stars" aria-label="五星评分">
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
              </div>
              <p>来自 286 次到店洗护后的回访记录</p>
            </div>
            <div className="review-grid">
              <article className="review-card">
                <div className="review-head">
                  <div>
                    <strong>陈女士</strong>
                    <span>比熊 · 精修造型</span>
                  </div>
                  <span className="review-score">5.0</span>
                </div>
                <p>美容师会先摸清楚打结位置再报价，修完没有剃秃，脸圆圆的很自然。</p>
              </article>
              <article className="review-card">
                <div className="review-head">
                  <div>
                    <strong>周先生</strong>
                    <span>英短 · 温和洗护</span>
                  </div>
                  <span className="review-score">4.9</span>
                </div>
                <p>猫咪平时很怕吹风，这次分段吹干还发了照片，回家状态挺放松。</p>
              </article>
              <article className="review-card">
                <div className="review-head">
                  <div>
                    <strong>林女士</strong>
                    <span>柴犬 · 基础洗护</span>
                  </div>
                  <span className="review-score">5.0</span>
                </div>
                <p>洗完毛很蓬，脚底和耳朵也清理得细，护理记录写得很清楚。</p>
              </article>
            </div>
          </div>
        </section>

        <section id="booking" className="booking-band">
          <div className="wrap booking">
            <div>
              <div className="section-head">
                <h2>预约到店</h2>
                <p>留下宠物信息，我们会根据体型、毛量和性格安排合适时段。</p>
              </div>
              <div className="contact-list">
                <div className="contact">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>上海市宜川路街道陕西北路 1620 号</span>
                </div>
                <div className="contact">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                  <span>周一至周日 10:00 - 21:00</span>
                </div>
                <div className="contact">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.11 5.18 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.6a2 2 0 0 1-.45 2.11L9 10.7a16 16 0 0 0 4.3 4.3l1.27-1.27a2 2 0 0 1 2.11-.45c.83.29 1.7.5 2.6.62A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>021-8877-6601</span>
                </div>
              </div>
              <figure
                className="store-map"
                aria-label="泡泡爪宠物洗护店位于上海市宜川路街道陕西北路 1620 号的清新手绘地图"
              >
                <img
                  src="assets/store-location-map.png"
                  alt="清新插画地图，标记泡泡爪宠物洗护位于上海市宜川路街道陕西北路 1620 号"
                />
              </figure>
            </div>
            <form>
              <div className="form-grid">
                <label>
                  您的称呼
                  <input type="text" name="name" placeholder="例如：李女士" />
                </label>
                <label>
                  联系电话
                  <input type="tel" name="phone" placeholder="请输入手机号" />
                </label>
              </div>
              <div className="form-grid">
                <label>
                  宠物类型
                  <select name="pet" defaultValue="狗狗">
                    <option>狗狗</option>
                    <option>猫咪</option>
                    <option>其他小宠</option>
                  </select>
                </label>
                <label>
                  预约项目
                  <select name="service" defaultValue="基础洗护">
                    <option>基础洗护</option>
                    <option>精修造型</option>
                    <option>皮毛养护</option>
                    <option>接送服务</option>
                  </select>
                </label>
              </div>
              <label>
                期望时间
                <input type="datetime-local" name="time" />
              </label>
              <label>
                宠物情况
                <textarea name="message" placeholder="体重、品种、是否怕水、是否打结等" />
              </label>
              <button className="button" type="submit">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
                提交预约
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <span>© 2026 泡泡爪宠物洗护店</span>
          <span>洗护 · 美容 · 护理 · 到店接送</span>
        </div>
      </footer>
    </>
  );
}
