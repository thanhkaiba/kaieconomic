import { useState, type ComponentType } from 'react'
import { RotateCcw } from 'lucide-react'
import type { SceneId } from '../data/extras'
import { BeNuoc, ChuKy, CungCau, LaiSuat, SucMua, TaiSan, TaiSanRong, ThuNhap, TraoDoi, TyGia } from './a'
import { BaKenh, CaiO, CauTuyet, ChiaLo, CoPhan, DinhKy, GiayNo, GioTrung, GopQuy, LaiPhang, RoQuy, RuiRo, TraTruoc } from './b'
import { BacThang, CamXuc, CayTien, DonBay, LenNui, LoiSong, Ponzi } from './c'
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
}

/** Các hình tự điều khiển bằng nút bấm, không cần nút "Xem lại". */
const interactive = new Set<SceneId>(['lai-suat', 'cung-cau', 'don-bay'])

export function Scene({ id, caption }: { id: SceneId; caption: string }) {
  const [run, setRun] = useState(0)
  const Body = registry[id]
  return (
    <figure className="scene">
      <div className="scene-stage">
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
