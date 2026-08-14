var SHEET_ID = "1dNzkqut1BTHtKzPBeim48Z1FQNYaieTnLxEkwTeeAhQ";
var SHEET_NAME = "Orders";
var TIME_ZONE = "Asia/Amman";

function sendJson(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return sendJson({
    success: true,
    message: "Connection successful",
    service: "Jazwooden Orders API"
  });
}

function doPost(e) {
  try {
    if (!e) {
      throw new Error("Request object is missing");
    }

    var payload = {};

    if (e.postData && e.postData.contents) {
      var rawBody = String(e.postData.contents).trim();

      if (rawBody) {
        try {
          payload = JSON.parse(rawBody);
        } catch (parseError) {
          payload = e.parameter || {};
        }
      }
    } else {
      payload = e.parameter || {};
    }

    var action = String(payload.action || payload.type || "").trim();

    // ACTION: Upload Image (base64 payload) - saves to Drive and returns file info
    if (action === 'uploadImage' || action === 'upload_image') {
      try {
        var uploadId = payload.uploadId || ('upl_' + new Date().getTime());
        var storedFileName = payload.storedFileName || payload.originalFileName || ('upload-' + uploadId + '.jpg');
        var mimeType = payload.mimeType || 'image/jpeg';
        var base64Data = payload.base64Data || '';
        var folderId = payload.folderId || payload.googleDriveFolderId || '';

        if (!base64Data) {
          return sendJson({ success: false, errorCode: 'NO_DATA', message: 'No base64Data provided' });
        }

        // Decode base64 and create file in Drive
        var bytes = Utilities.base64Decode(base64Data);
        var blob = Utilities.newBlob(bytes, mimeType, storedFileName);

        var file;
        if (folderId) {
          try {
            var folder = DriveApp.getFolderById(folderId);
            file = folder.createFile(blob);
          } catch (ferr) {
            // fallback to root folder if provided folder not accessible
            file = DriveApp.createFile(blob);
          }
        } else {
          file = DriveApp.createFile(blob);
        }

        // Make file viewable via link (optional) - set to anyone with link can view
        try {
          file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        } catch (shareErr) {
          // ignore sharing errors
        }

        var fileId = file.getId();
        var fileUrl = file.getUrl();

        return sendJson({
          success: true,
          action: 'uploadImage',
          uploadId: uploadId,
          fileId: fileId,
          fileUrl: fileUrl,
          storedFileName: storedFileName,
          message: 'File uploaded to Drive successfully'
        });

      } catch (err) {
        return sendJson({ success: false, errorCode: 'UPLOAD_FAILED', message: String(err) });
      }
    }

    if (action === "healthCheck" || action === "health_check" || action === "testConnection") {
      return sendJson({
        success: true,
        action: "healthCheck",
        message: "Google connection is working successfully"
      });
    }

    var order = payload.order || payload.data || payload;

    if (!order || typeof order !== "object") {
      throw new Error("Order data is missing or invalid");
    }

    function pick(keys, defaultValue) {
      for (var i = 0; i < keys.length; i++) {
        var key = keys[i];

        if (
          Object.prototype.hasOwnProperty.call(order, key) &&
          order[key] !== null &&
          order[key] !== undefined &&
          order[key] !== ""
        ) {
          var value = order[key];

          if (Array.isArray(value)) {
            return value.join("، ");
          }

          if (typeof value === "object") {
            return JSON.stringify(value);
          }

          return value;
        }
      }

      return defaultValue === undefined ? "" : defaultValue;
    }

    var customerName = pick([
      "name", "customer_name", "customerName", "full_name", "fullName"
    ]);

    var countryCode = pick([
      "country_code", "countryCode", "dial_code", "dialCode"
    ]);

    var phone = pick([
      "phone", "phone_number", "phoneNumber", "mobile"
    ]);

    var orderTypeRaw = pick([
      "order_type", "orderType"
    ]);

    var productId = pick([
      "product_id", "productId", "item_id", "itemId"
    ]);

    var productName = pick([
      "product_name", "productName", "product", "item_name", "itemName"
    ]);

    var category = pick([
      "category", "product_category", "productCategory"
    ]);

    var phrase = pick([
      "custom_phrase", "customPhrase", "phrase", "engraving_text", "engravingText", "custom_text",
      "customText", "requested_text", "requestedText", "text"
    ]);

    var details = pick([
      "details", "description", "notes", "message", "custom_details",
      "customDetails", "design_details", "designDetails"
    ]);

    var size = pick([
      "size", "dimensions", "product_size", "productSize"
    ]);

    var color = pick([
      "color", "product_color", "productColor"
    ]);

    var material = pick([
      "material", "wood_type", "woodType"
    ]);

    var quantity = pick([
      "quantity", "qty", "count"
    ], 1);

    var unitPrice = pick([
      "price", "unit_price", "unitPrice"
    ], 0);

    var totalPrice = pick([
      "total", "total_price", "totalPrice", "amount",
      "final_price", "finalPrice"
    ]);

    if (!totalPrice && unitPrice) {
      totalPrice = Number(unitPrice) * Number(quantity || 1);
    }

    var city = pick([
      "city", "customer_city", "customerCity"
    ]);

    var address = pick([
      "address", "customer_address", "customerAddress",
      "delivery_address", "deliveryAddress"
    ]);

    var paymentMethod = pick([
      "payment_method", "paymentMethod", "payment"
    ]);

    var imageUrl = pick([
      "image_link", "imageLink", "image_url", "imageUrl", "photo_url", "photoUrl", "drive_url",
      "driveUrl", "file_url", "fileUrl", "uploaded_image", "uploadedImage"
    ]);

    var status = pick([
      "status", "order_status", "orderStatus"
    ], "جديد");

    if (!customerName && !phone && !productName) {
      return sendJson({
        success: false,
        message: "No valid order data was received"
      });
    }

    var orderTypeTranslations = {
      "Cart Purchase": "شراء من السلة",
      "Custom Design Request": "طلب تصميم مخصص",
      "Custom Order": "طلب مخصص",
      "Direct Purchase": "شراء مباشر",
      "cart_purchase": "شراء من السلة",
      "custom_design_request": "طلب تصميم مخصص",
      "custom_order": "طلب مخصص",
      "direct_purchase": "شراء مباشر"
    };

    var orderType =
      orderTypeTranslations[String(orderTypeRaw)] ||
      orderTypeRaw ||
      "طلب جديد";

    var now = new Date();

    var receivedOrderId = pick([
      "order_id", "orderId", "id", "request_id", "requestId"
    ]);

    var orderId = receivedOrderId ||
      "JAZ-" +
      Utilities.formatDate(now, TIME_ZONE, "yyyyMMdd-HHmmss") +
      "-" +
      Math.floor(1000 + Math.random() * 9000);

    var receivedDate = pick([
      "created_at", "createdAt", "timestamp", "date"
    ]);

    var orderDate = receivedDate ? new Date(receivedDate) : now;

    if (isNaN(orderDate.getTime())) {
      orderDate = now;
    }

    var formattedDate = Utilities.formatDate(
      orderDate,
      TIME_ZONE,
      "yyyy/MM/dd HH:mm:ss"
    );

    var spreadsheet;
    try {
      if (SHEET_ID) {
        spreadsheet = SpreadsheetApp.openById(SHEET_ID);
      } else {
        spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
      }
    } catch (sheetErr) {
      spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    }
    
    if (!spreadsheet) {
      throw new Error("Could not access Google Spreadsheet");
    }

    var sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
    }

    var headers = [
      "التاريخ والوقت",
      "رقم الطلب",
      "نوع الطلب",
      "اسم العميل",
      "مفتاح الدولة",
      "رقم الهاتف",
      "معرف المنتج",
      "اسم المنتج",
      "التصنيف",
      "العبارة المطلوبة",
      "التفاصيل والملاحظات",
      "المقاس",
      "اللون",
      "نوع الخشب أو المادة",
      "الكمية",
      "سعر الوحدة",
      "السعر الإجمالي",
      "المدينة",
      "العنوان",
      "طريقة الدفع",
      "رابط الصورة",
      "حالة الطلب"
    ];

    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    } else {
      var firstRow = sheet
        .getRange(1, 1, 1, Math.max(sheet.getLastColumn(), headers.length))
        .getDisplayValues()[0];

      var oldJsonLayout =
        firstRow[0] === "Date" ||
        firstRow[0] === "التاريخ" ||
        firstRow[1] === "Order Data" ||
        firstRow[1] === "بيانات الطلب";

      if (oldJsonLayout) {
        throw new Error(
          "Rename the current Orders sheet to Orders-Old, then send the order again"
        );
      }

      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }

    var headerRange = sheet.getRange(1, 1, 1, headers.length);

    headerRange
      .setFontWeight("bold")
      .setBackground("#6B4423")
      .setFontColor("#FFFFFF")
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle")
      .setWrap(true);

    sheet.setFrozenRows(1);
    sheet.setRightToLeft(true);
    sheet.setRowHeight(1, 42);

    sheet.appendRow([
      formattedDate,
      orderId,
      orderType,
      customerName,
      countryCode,
      phone,
      productId,
      productName,
      category,
      phrase,
      details,
      size,
      color,
      material,
      quantity,
      unitPrice,
      totalPrice,
      city,
      address,
      paymentMethod,
      imageUrl,
      status
    ]);

    var lastRow = sheet.getLastRow();
    var rowRange = sheet.getRange(lastRow, 1, 1, headers.length);

    rowRange
      .setVerticalAlignment("middle")
      .setWrap(true);

    sheet.getRange(lastRow, 5, 1, 3).setNumberFormat("@");
    sheet.getRange(lastRow, 16, 1, 2).setNumberFormat("#,##0.00");

    if (lastRow % 2 === 0) {
      rowRange.setBackground("#F8F3ED");
    } else {
      rowRange.setBackground("#FFFFFF");
    }

    sheet.setRowHeight(lastRow, 48);

    if (
      imageUrl &&
      (
        String(imageUrl).indexOf("https://") === 0 ||
        String(imageUrl).indexOf("http://") === 0
      )
    ) {
      var imageLink = SpreadsheetApp
        .newRichTextValue()
        .setText("عرض الصورة")
        .setLinkUrl(String(imageUrl))
        .build();

      sheet.getRange(lastRow, 21).setRichTextValue(imageLink);
    }

    var widths = [
      155, 190, 155, 170, 100, 145, 150, 260, 150, 230, 320,
      130, 120, 160, 80, 115, 130, 130, 280, 140, 130, 120
    ];

    for (var column = 0; column < widths.length; column++) {
      sheet.setColumnWidth(column + 1, widths[column]);
    }

    return sendJson({
      success: true,
      action: "createOrder",
      orderId: orderId,
      row: lastRow,
      message: "Order saved and organized successfully"
    });

  } catch (error) {
    console.error(error);

    return sendJson({
      success: false,
      message: error.message || "Unknown error",
      error: String(error)
    });
  }
}
