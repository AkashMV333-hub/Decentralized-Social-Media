import org.json.JSONObject;
import org.w3c.dom.Document;
import org.w3c.dom.NamedNodeMap;
import org.w3c.dom.Node;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.io.ByteArrayInputStream;

public class AadhaarDecoder {
    public static void main(String[] args) {
        try {
            if (args.length == 0) {
                System.out.println("Usage: java AadhaarDecoder \"<xml-string>\"");
                return;
            }

            // Aadhaar XML comes from QR code decoding
            String xmlData = args[0];

            // Parse XML
            DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
            DocumentBuilder builder = factory.newDocumentBuilder();
            ByteArrayInputStream input = new ByteArrayInputStream(xmlData.getBytes("UTF-8"));
            Document doc = builder.parse(input);

            // Get root element (PrintLetterBarcodeData)
            Node root = doc.getFirstChild();
            NamedNodeMap attributes = root.getAttributes();

            // Convert attributes into JSON
            JSONObject json = new JSONObject();
            for (int i = 0; i < attributes.getLength(); i++) {
                Node attr = attributes.item(i);
                json.put(attr.getNodeName(), attr.getNodeValue());
            }

            // Print JSON
            System.out.println(json.toString(2));
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
