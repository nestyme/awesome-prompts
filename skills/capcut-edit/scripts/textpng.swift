import AppKit

// usage: textpng "TEXT" out.png [centerYFromTop]
let args = CommandLine.arguments
let text = args[1]
let out = args[2]
let centerY: CGFloat = args.count > 3 ? CGFloat(Double(args[3]) ?? 290) : 290
let W: CGFloat = 720, H: CGFloat = 1280

func attrs(_ s: CGFloat) -> [NSAttributedString.Key: Any] {
    let f = NSFont(name: "Impact", size: s) ?? NSFont.boldSystemFont(ofSize: s)
    let shadow = NSShadow()
    shadow.shadowColor = NSColor.black.withAlphaComponent(0.55)
    shadow.shadowBlurRadius = 14
    shadow.shadowOffset = NSSize(width: 0, height: -3)
    return [.font: f, .foregroundColor: NSColor.white, .strokeColor: NSColor.black,
            .strokeWidth: -3.5, .shadow: shadow, .kern: 1.0]
}

var size: CGFloat = 132
while NSAttributedString(string: text, attributes: attrs(size)).size().width > 640 && size > 40 { size -= 4 }
let str = NSAttributedString(string: text, attributes: attrs(size))

let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(W), pixelsHigh: Int(H),
                           bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
                           colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
NSColor.clear.set()
NSRect(x: 0, y: 0, width: W, height: H).fill()
let sz = str.size()
str.draw(at: NSPoint(x: (W - sz.width) / 2, y: H - centerY - sz.height / 2))
NSGraphicsContext.restoreGraphicsState()
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: out))
