(function () {
    var dia = document.querySelectorAll("dialog");
    if (dia.length) {
        dia.forEach(d => d.innerHTML = "");
    }

    var styleElem = document.head.appendChild(document.createElement("style"));
    styleElem.innerHTML = `
        dialog::backdrop {
            background: radial-gradient(circle at top left, rgba(255, 255, 255, 0.94), rgba(241, 245, 249, 0.92) 45%, rgba(226, 232, 240, 0.94) 100%);
        }
        ::selection {
            background: #0C7AFA;
            color: #ffffff;
        }
        dialog {
            border: none;
            outline: none;
            margin: auto;
            padding: 0;
            background: transparent;
            max-width: 95vw;
            max-height: 95vh;
            overflow: auto;
        }
        dialog label,
        dialog input {
            position: static !important;
            top: auto !important;
            left: auto !important;
            right: auto !important;
            bottom: auto !important;
            transform: none !important;
            box-sizing: border-box !important;
        }
        .ms-dialog-shell {
            position: relative;
            width: 340px;
            max-width: 92vw;
            padding: 28px 24px;
            border-radius: 28px;
            background: radial-gradient(circle at top left, #ffffff, #f8fafc 55%, #f1f5f9 100%);
            border: 1px solid rgba(197, 79, 218, 0.28);
            box-shadow: 0 20px 50px rgba(17, 24, 39, 0.14);
            font-family: "Inter", Arial, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            color: #111827;
            text-align: center;
            overflow: hidden;
            box-sizing: border-box;
        }
        .ms-dialog-shell * {
            box-sizing: border-box;
        }
        .ms-dialog-orb {
            position: absolute;
            width: 130px;
            height: 130px;
            border-radius: 50%;
            opacity: 0.22;
            pointer-events: none;
            z-index: 0;
        }
        .ms-dialog-orb-top {
            top: -50px;
            right: -45px;
            background: #C54FDA;
        }
        .ms-dialog-orb-bottom {
            bottom: -55px;
            left: -45px;
            background: #E120E4;
        }
        .ms-dialog-content {
            position: relative;
            z-index: 2;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
            width: 100%;
        }
        .ms-brand-title {
            font-size: 1.55rem;
            font-weight: 900;
            letter-spacing: 1.2px;
            color: #111827;
            line-height: 1.25;
            width: 100%;
        }
        .ms-brand-sub {
            font-size: 0.86rem;
            font-weight: 800;
            letter-spacing: 0.5px;
            color: #C54FDA;
            line-height: 1.35;
            width: 100%;
            margin-bottom: 2px;
        }
        .ms-logo-frame {
            width: 92px;
            height: 92px;
            border-radius: 24px;
            background: #ffffff;
            border: 1px solid rgba(197, 79, 218, 0.25);
            box-shadow: 0 10px 24px rgba(197, 79, 218, 0.14);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 12px;
            margin: 4px 0;
        }
        .ms-logo-frame img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
        }
        .ms-choice-card {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 10px;
            padding: 12px 14px;
            border-radius: 18px;
            background: #ffffff;
            border: 1px solid rgba(197, 79, 218, 0.25);
            margin: 4px 0;
        }
        .ms-choice-option {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            padding: 6px 4px;
            cursor: pointer;
        }
        .ms-choice-label {
            font-weight: 800;
            color: #111827;
            font-size: 0.92rem;
            letter-spacing: 0.4px;
            cursor: pointer;
            margin: 0 !important;
            width: auto !important;
        }
        .ms-choice-radio {
            width: 18px !important;
            height: 18px !important;
            accent-color: #C54FDA;
            cursor: pointer;
            margin: 0 !important;
        }
        .ms-id-row {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 10px 12px;
            border-radius: 16px;
            background: #ffffff;
            border: 1px dashed #C54FDA;
            margin: 6px 0;
        }
        .ms-id-meta {
            display: flex;
            align-items: center;
            gap: 8px;
            min-width: 0;
            flex: 1;
            text-align: left;
        }
        .ms-icon-tile {
            width: 30px;
            height: 30px;
            min-width: 30px;
            border-radius: 10px;
            background: linear-gradient(135deg, #C54FDA, #E120E4);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 6px 16px rgba(197, 79, 218, 0.25);
        }
        .ms-icon-tile svg {
            width: 16px;
            height: 16px;
            fill: #ffffff;
            display: block;
        }
        .ms-id-text-wrap {
            display: flex;
            flex-direction: column;
            min-width: 0;
            flex: 1;
        }
        .ms-input-label {
            font-size: 0.68rem !important;
            font-weight: 800 !important;
            letter-spacing: 0.8px;
            color: #6b7280 !important;
            text-transform: uppercase;
            line-height: 1.2 !important;
            margin: 0 !important;
            width: auto !important;
        }
        .ms-id-value {
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            font-size: 0.84rem;
            font-weight: 700;
            color: #111827;
            line-height: 1.3;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        .ms-copy-btn {
            position: relative;
            width: 36px;
            height: 36px;
            min-width: 36px;
            border-radius: 12px;
            border: 1px solid rgba(197, 79, 218, 0.3);
            background: #ffffff;
            color: #111827;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: transform 0.2s ease, background 0.2s ease;
            box-shadow: 0 6px 14px rgba(0, 0, 0, 0.06);
        }
        .ms-copy-btn:hover,
        .ms-copy-btn.copied {
            background: linear-gradient(135deg, #C54FDA, #E120E4);
            transform: translateY(-1px);
        }
        .ms-copy-btn svg {
            width: 16px;
            height: 16px;
            fill: #111827;
            display: block;
        }
        .ms-copy-btn:hover svg,
        .ms-copy-btn.copied svg {
            fill: #ffffff;
        }
        .ms-tooltip {
            position: absolute;
            bottom: calc(100% + 8px);
            left: 50%;
            transform: translateX(-50%) translateY(4px);
            background: #111827;
            color: #ffffff;
            font-size: 0.72rem;
            font-weight: 700;
            padding: 5px 10px;
            border-radius: 10px;
            white-space: nowrap;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.2s ease, transform 0.2s ease;
            box-shadow: 0 8px 20px rgba(17, 24, 39, 0.22);
            z-index: 30;
        }
        .ms-copy-btn.show-tooltip .ms-tooltip {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        .ms-tg-btn {
            width: 100%;
            margin-top: 6px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            text-decoration: none;
            color: #ffffff;
            background: linear-gradient(135deg, #C54FDA, #E120E4);
            padding: 13px 22px;
            border-radius: 999px;
            font-size: 0.92rem;
            font-weight: 800;
            box-shadow: 0 14px 30px rgba(197, 79, 218, 0.32);
            transition: transform 0.25s ease;
            border: none;
            cursor: pointer;
        }
        .ms-tg-btn:hover {
            transform: translateY(-2px);
        }
        .ms-run-btn {
            width: 100%;
            border: none;
            padding: 12px 18px;
            border-radius: 14px;
            font-weight: 800;
            font-size: 0.95rem;
            background: linear-gradient(135deg, #C54FDA, #E120E4);
            color: #ffffff;
            cursor: pointer;
            box-shadow: 0 12px 26px rgba(197, 79, 218, 0.3);
            transition: transform 0.25s ease;
        }
        .ms-run-btn:hover {
            transform: translateY(-2px);
        }
        .ms-footer-note {
            margin-top: 6px;
            padding-top: 10px;
            width: 100%;
            border-top: 1px solid rgba(107, 114, 128, 0.18);
            font-size: 0.78rem;
            font-weight: 700;
            color: #6b7280;
        }
    `;

    function copyText(text, btn) {
        const str = String(text ?? "");
        if (!str) return;

        const showCopied = () => {
            if (!btn) return;
            btn.classList.add("show-tooltip", "copied");
            clearTimeout(btn._msCopyTimer);
            btn._msCopyTimer = setTimeout(() => {
                btn.classList.remove("show-tooltip", "copied");
            }, 1400);
        };

        const runFallback = () => {
            const ta = document.createElement("textarea");
            ta.value = str;
            ta.setAttribute("readonly", "");
            ta.style.position = "fixed";
            ta.style.top = "0";
            ta.style.left = "0";
            ta.style.width = "2px";
            ta.style.height = "2px";
            ta.style.opacity = "0.01";
            const parentContainer = (btn && btn.closest("dialog")) || document.body;
            parentContainer.appendChild(ta);
            ta.focus();
            ta.select();
            try {
                document.execCommand("copy");
            } catch (_) {}
            parentContainer.removeChild(ta);
            showCopied();
        };

        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            navigator.clipboard.writeText(str).then(showCopied).catch(runFallback);
        } else {
            runFallback();
        }
    }

    window.copyText = copyText;

    var loader = document.createElement("dialog");
    document.body.appendChild(loader);
    loader.innerHTML = `
        <div class="ms-dialog-shell" style="padding:22px 26px;width:auto;min-width:220px;">
            <div class="ms-dialog-orb ms-dialog-orb-top"></div>
            <div class="ms-dialog-orb ms-dialog-orb-bottom"></div>
            <div class="ms-dialog-content" style="gap:6px;">
                <div style="font-weight:800;font-size:0.95rem;color:#111827;letter-spacing:0.6px;">PLEASE WAIT...</div>
            </div>
        </div>
    `;

    function showLoader() {
        loader.showModal();
        setTimeout(() => hideLoader(), 8000);
    }

    var hideLoader = () => loader.close();
    showLoader();

    function updateBattery(val) {
        val = Math.max(0, Math.min(100, Number(val) || 0));
        const levelEl = document.querySelector(".level");
        const percentEl = document.querySelector(".percent");
        if (levelEl) {
            levelEl.style.width = val + "%";
            levelEl.style.background = val < 20 ? "#ff3b30" : "#000";
            if (val >= 96) {
                levelEl.style.borderRadius = "3px";
            } else {
                levelEl.style.borderRadius = "3px 0 0 3px";
            }
        }
        if (percentEl) {
            percentEl.textContent = val;
        }
    }

    function applyMobileBoxScale(boxEl) {
        if (!boxEl) return;
        const viewportW = window.innerWidth || document.documentElement.clientWidth || 440;
        if (viewportW < 440) {
            const scaleRatio = viewportW / 440;
            boxEl.style.width = "440px";
            boxEl.style.maxWidth = "none";
            boxEl.style.transformOrigin = "top left";
            boxEl.style.transform = `scale(${scaleRatio})`;
            document.documentElement.style.overflowX = "hidden";
            document.body.style.overflowX = "hidden";
        } else {
            boxEl.style.width = "440px";
            boxEl.style.maxWidth = "none";
            boxEl.style.transformOrigin = "top left";
            boxEl.style.transform = "scale(1)";
            document.documentElement.style.overflowX = "";
            document.body.style.overflowX = "";
        }
    }

    function openUnlockedDialog() {
        var selectDialog = document.createElement("dialog");
        document.body.appendChild(selectDialog);
        selectDialog.innerHTML = `
            <div class="ms-dialog-shell">
                <div class="ms-dialog-orb ms-dialog-orb-top"></div>
                <div class="ms-dialog-orb ms-dialog-orb-bottom"></div>
                <div class="ms-dialog-content">
                    <div class="ms-brand-title">MAGIC SCRIPTS</div>
                    <div class="ms-brand-sub">( 🤗 QX MAIL/USDT 🤗 )</div>
                    <div class="ms-logo-frame">
                        <img src="https://magic-scripts-official.vercel.app/logo.svg" alt="Magic Scripts Logo" onerror="this.onerror=null;this.src='http://luvscripts.com/logo.svg';">
                    </div>
                    <div class="ms-choice-card">
                        <label class="ms-choice-option" for="bp">
                            <span class="ms-choice-label">QX MAIL</span>
                            <input id="bp" class="ms-choice-radio" type="radio" name="pay" value="bp" checked>
                        </label>
                        <hr style="border:none;border-top:1px solid rgba(107,114,128,0.16);margin:0;">
                        <label class="ms-choice-option" for="usdt">
                            <span class="ms-choice-label">USDT</span>
                            <input id="usdt" class="ms-choice-radio" type="radio" name="pay" value="usdt">
                        </label>
                    </div>
                    <button type="button" class="ms-run-btn runcode_btn">RUN MAGIC 🪄</button>
                    <a href="https://t.me/Magic_Scripts" target="_blank" rel="noopener noreferrer" class="ms-tg-btn">
                        🚀 Telegram @Magic_Scripts
                    </a>
                    <div class="ms-footer-note">🚀 @Magic_Scripts</div>
                </div>
            </div>
        `;
        selectDialog.showModal();

        const runBtn = selectDialog.querySelector(".runcode_btn");
        const bpRadio = selectDialog.querySelector("#bp");
        const usdtRadio = selectDialog.querySelector("#usdt");

        if (bpRadio) bpRadio.blur();
        if (usdtRadio) usdtRadio.blur();

        const runSelectedMode = () => {
            const selectedEl = selectDialog.querySelector('input[name="pay"]:checked');
            const selectedPay = selectedEl ? selectedEl.value : "bp";
            selectDialog.close();

            var usdtImg = document.querySelector(".usdt");
            var bpImg = document.querySelector(".bp");
            var subjectEl = document.querySelector(".subject");
            var receivedTimeEl = document.querySelector(".receivedTime");
            var batteryEl = document.querySelector(".battery");
            var batteryTipEl = document.querySelector(".battery-tip");
            var bodyEl = document.querySelector(".body");

            if (selectedPay === "bp") {
                if (usdtImg) usdtImg.style.display = "none";
                if (bpImg) bpImg.style.display = "block";
            } else {
                if (bpImg) bpImg.style.display = "none";
                if (usdtImg) usdtImg.style.display = "block";
                if (subjectEl) {
                    subjectEl.innerHTML = "[Binance] USDT Deposit Confirmed <br> - " + new Date().toISOString().replace("T", " ").replace(/\.\d{3}Z$/, " (UTC)");
                    subjectEl.style = "color:#292929;font-weight:500;width:360px;left:17px;top:127px;padding:2px 0;z-index:3;";
                }
                if (receivedTimeEl) {
                    receivedTimeEl.style = "font-weight:500;top:223px;left:135px;color:#666;z-index:3;";
                }
                if (batteryEl) {
                    batteryEl.style = "top:21.4px;left:369px;width:29.6px;height:16.2px;z-index:3;";
                }
                if (batteryTipEl) {
                    batteryTipEl.style = "left:399.8px;top:27.3px;z-index:3;";
                }
                if (bodyEl) {
                    bodyEl.innerHTML = 'Your deposit of 9000 USDT is now available in your Binance account. Log in to check your balance. Read our <span style="color:#ecc23a">FAQs</span> if you are running into problems.';
                    bodyEl.style = "font-size:14px;color:#111;font-family:sans-serif;width:370px;top:390px;line-height: 20px;left:30px;z-index:3;";
                }
            }

            var boxEl = document.querySelector("#box");
            var btnEl = document.querySelector(".btn");
            var batInpEl = document.querySelector(".bat_inp");
            var batLabelEl = document.querySelector(".bat_label");

            if (boxEl) {
                boxEl.style.display = "block";
                boxEl.contentEditable = true;
                applyMobileBoxScale(boxEl);
                if (!boxEl._msResizeBound) {
                    boxEl._msResizeBound = true;
                    window.addEventListener("resize", () => applyMobileBoxScale(boxEl));
                }
            }
            if (btnEl) btnEl.style.display = "flex";
            if (batInpEl) batInpEl.style.display = "block";
            if (batLabelEl) batLabelEl.style.display = "block";

            document.body.contentEditable = true;

            if (btnEl && !btnEl._msBound) {
                btnEl._msBound = true;
                btnEl.addEventListener("click", () => {
                    document.body.contentEditable = false;
                    if (typeof html2canvas === "function" && boxEl) {
                        const prevTransform = boxEl.style.transform;
                        boxEl.style.transform = "scale(1)";
                        html2canvas(boxEl).then(canvas => {
                            let a = document.createElement("a");
                            a.download = `SS-${Date.now()}.png`;
                            a.href = canvas.toDataURL("image/png");
                            a.click();
                        }).finally(() => {
                            boxEl.style.transform = prevTransform;
                            applyMobileBoxScale(boxEl);
                        });
                    }
                });
            }

            if (batInpEl) {
                updateBattery(Number(batInpEl.value));
                batInpEl.addEventListener("input", () => {
                    updateBattery(Number(batInpEl.value));
                });
                batInpEl.onchange = () => {
                    updateBattery(Number(batInpEl.value));
                };
            }

            var currentTime = new Date().toLocaleTimeString("en", { timeStyle: "short" });
            if (receivedTimeEl) receivedTimeEl.innerHTML = currentTime;
            var mainTimeEl = document.querySelector(".time");
            if (mainTimeEl) mainTimeEl.innerHTML = currentTime.replace(/\s|PM|AM/g, "");
        };

        selectDialog.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.keyCode === 13) {
                e.preventDefault();
                e.stopPropagation();
                runSelectedMode();
            }
        });

        if (runBtn) {
            runBtn.addEventListener("click", (e) => {
                e.preventDefault();
                runSelectedMode();
            });
        }
    }

    const crypto = localStorage.getItem("ahmad_script_uid");
    if (crypto) {
        fetch(`https://ms-api-pro.vercel.app/f?id=${crypto}`)
            .then(res => res.text())
            .then(data => {
                hideLoader();
                if (data.trim() === "F") {
                    openUnlockedDialog();
                } else {
                    SETITEM(crypto);
                }
            })
            .catch(() => {
                hideLoader();
                SETITEM(crypto);
            });
    } else {
        let cid = self.crypto.getRandomValues(new BigUint64Array(1))[0];
        localStorage.setItem("ahmad_script_uid", cid);
        SETITEM(cid);
        hideLoader();
    }

    function SETITEM(cid) {
        const uid = String(cid ?? "");
        var myDialog = document.createElement("dialog");
        document.body.appendChild(myDialog);
        myDialog.innerHTML = `
            <div class="ms-dialog-shell">
                <div class="ms-dialog-orb ms-dialog-orb-top"></div>
                <div class="ms-dialog-orb ms-dialog-orb-bottom"></div>
                <div class="ms-dialog-content">
                    <div class="ms-brand-title">MAGIC SCRIPTS</div>
                    <div class="ms-brand-sub">( 🔒 QX MAIL 🔒 )</div>
                    <div class="ms-logo-frame">
                        <img src="https://magic-scripts-official.vercel.app/logo.svg" alt="Magic Scripts Logo" onerror="this.onerror=null;this.src='http://luvscripts.com/logo.svg';">
                    </div>
                    <div class="badge field ms-id-row">
                        <div class="ms-id-meta">
                            <span class="icon-tile ms-icon-tile">
                                <svg viewBox="0 0 24 24"><path d="M12 1 3 5v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V5l-9-4Zm0 10.99h7c-.5 4.1-3.3 7.8-7 8.9V12H5V6.3l7-3.1v8.79Z"/></svg>
                            </span>
                            <div class="ms-id-text-wrap">
                                <span class="input_label ms-input-label">ID</span>
                                <div class="value ms-id-value" id="vid">${uid}</div>
                            </div>
                        </div>
                        <button type="button" class="copy-btn ms-copy-btn" aria-label="Copy ID">
                            <svg viewBox="0 0 24 24"><path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v16h13a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" /></svg>
                            <span class="tooltip ms-tooltip">Copied ✓</span>
                        </button>
                    </div>
                    <a href="https://t.me/Magic_Scripts" target="_blank" rel="noopener noreferrer" class="ms-tg-btn">
                        🚀 Telegram @Magic_Scripts
                    </a>
                </div>
            </div>
        `;
        myDialog.showModal();

        const copyBtn = myDialog.querySelector(".copy-btn");
        if (copyBtn) {
            copyBtn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                copyText(uid, copyBtn);
            });
        }
    }
})();
