import { useEffect, useRef, useState, type ComponentType } from 'react'
import { RotateCcw } from 'lucide-react'
import type { SceneId } from '../data/extras'
import { BeNuoc, ChuKy, CungCau, LaiSuat, SucMua, TaiSan, TaiSanRong, ThuNhap, TraoDoi, TyGia } from './a'
import { BaKenh, CaiO, CauTuyet, ChiaLo, CoPhan, DinhKy, GiayNo, GioTrung, GopQuy, LaiPhang, RoQuy, RuiRo, TraTruoc } from './b'
import { BacThang, CamXuc, CayTien, DonBay, LenNui, LoiSong, Ponzi } from './c'
import { DatLenh, DuongBang, HaiCua, HoaVonScene, LaChan, LaiGop, NenMong, NguonVon, PhiAnMon, ThuNho, TuDong } from './d'
import './scenes.css'

const registry: Record<SceneId, ComponentType> = {
  'trao-doi': TraoDoi,
  'suc-mua': SucMua,
  'lai-suat': LaiSuat,
  'cung-cau': CungCau,
  'chu-ky': ChuKy,
  'ty-gia': TyGia,
  'be-nuoc': BeNuoc,
  'tai-san': TaiSan,
  'tai-san-rong': TaiSanRong,
  'thu-nhap': ThuNhap,
  'chia-lo': ChiaLo,
  'tra-truoc': TraTruoc,
  'cai-o': CaiO,
  'lai-phang': LaiPhang,
  'gop-quy': GopQuy,
  'cau-tuyet': CauTuyet,
  'rui-ro': RuiRo,
  'giay-no': GiayNo,
  'co-phan': CoPhan,
  'ro-quy': RoQuy,
  'ba-kenh': BaKenh,
  'gio-trung': GioTrung,
  'dinh-ky': DinhKy,
  'cam-xuc': CamXuc,
  ponzi: Ponzi,
  'don-bay': DonBay,
  'loi-song': LoiSong,
  'len-nui': LenNui,
  'cay-tien': CayTien,
  'bac-thang': BacThang,
  'nen-mong': NenMong,
  'hai-cua': HaiCua,
  'dat-lenh': DatLenh,
  'phi-an-mon': PhiAnMon,
  'tu-dong': TuDong,
  'thu-nho': ThuNho,
  'lai-gop': LaiGop,
  'hoa-von': HoaVonScene,
  'duong-bang': DuongBang,
  'nguon-von': NguonVon,
  'la-chan': LaChan,
}

/** Các hình tự điều khiển bằng nút bấm, không cần nút "Xem lại". */
const interactive = new Set<SceneId>(['lai-suat', 'cung-cau', 'don-bay'])

export function Scene({ id, caption }: { id: SceneId; caption: string }) {
  const [run, setRun] = useState(0)
  // Hoạt ảnh chờ tới khi hình hiện ra trong màn hình (và tạm dừng khi cuộn đi), để người xem không bỏ lỡ đoạn đầu.
  const stage = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const el = stage.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    // Trừ đi phần bị thanh trên và thanh tab che; hình hiện được từ 60% trở lên thì chạy.
    const io = new IntersectionObserver(([entry]) => setPaused(entry.intersectionRatio < 0.6), {
      rootMargin: '-57px 0px -66px 0px',
      threshold: [0, 0.6, 1],
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const Body = registry[id]
  return (
    <figure className="scene">
      <div ref={stage} className={`scene-stage ${paused ? 'paused' : ''}`}>
        <Body key={run} />
      </div>
      <figcaption>
        <span>{caption}</span>
        {!interactive.has(id) && (
          <button type="button" className="scene-replay" onClick={() => setRun((n) => n + 1)}>
            <RotateCcw size={13} aria-hidden /> Xem lại
          </button>
        )}
      </figcaption>
    </figure>
  )
}

export const sceneIds = Object.keys(registry) as SceneId[]
